const addButton = document.getElementById("addButton");

const customers = 
    JSON.parse(localStorage.getItem("customers"))
    || [];

let editingIndex = -1;

addButton.addEventListener("click", function () {

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("phoneNumber").value;
    const product = document.getElementById("productName").value;
    
    if (name === "" || phone === "" || product === "") {
    alert("すべて入力してください");
    return;
}



if (editingIndex === -1) {

    customers.push({
        name: name,
        phone: phone,
        product: product,
        date: new Date().toLocaleString()
    });

} else {

    customers[editingIndex] = {
        name: name,
        phone: phone,
        product: product,
        date: customers[editingIndex].date
    };

    editingIndex = -1;

    addButton.textContent = "登録";
}

    localStorage.setItem(
    "customers",
    JSON.stringify(customers)
);
 
    document.getElementById("customerName").value = "";
    document.getElementById("phoneNumber").value = "";
    document.getElementById("productName").value = "";


    displayCustomers();
});

function displayCustomers() {

    const customerList = document.getElementById("customerList");

    const customerCount =
        document.getElementById("customerCount");



    
    customerList.innerHTML = "";

    const searchText =
        document.getElementById("searchBox")
        .value
        .toLowerCase();

    const filteredCustomers =
        customers.filter(customer =>
            customer.name
               .toLowerCase()
               .includes(searchText)
    );
 
    customerCount.textContent =
       "検索結果: " +
       filteredCustomers.length +
       "件";

 
    customers.forEach(function (customer,index) {

         if (
             !customer.name
                 .toLowerCase()
                 .includes(searchText)
    ) {
        return;
    }

     const tr =
            document.createElement("tr");

        const nameTd =
            document.createElement("td");
        nameTd.textContent =
            customer.name;

        const phoneTd =
            document.createElement("td");
        phoneTd.textContent =
            customer.phone;

        const productTd =
            document.createElement("td");
        productTd.textContent =
            customer.product;

        const dateTd =
            document.createElement("td");
        dateTd.textContent =
            customer.date || "未登録";

        const actionTd =
            document.createElement("td");

        const editButton =
            document.createElement("button");

        editButton.textContent = "編集";

        editButton.addEventListener("click", function () {

            document.getElementById("customerName").value =
                customer.name;

            document.getElementById("phoneNumber").value =
                customer.phone;

            document.getElementById("productName").value =
                customer.product;

            editingIndex = index;

            addButton.textContent = "更新";
        });

        const deleteButton =
            document.createElement("button");

        deleteButton.textContent = "削除";

        deleteButton.addEventListener("click", function () {

            customers.splice(index, 1);

            localStorage.setItem(
                "customers",
                JSON.stringify(customers)
            );

            displayCustomers();
        });

        actionTd.appendChild(editButton);
        actionTd.appendChild(deleteButton);

        tr.appendChild(nameTd);
        tr.appendChild(phoneTd);
        tr.appendChild(productTd);
        tr.appendChild(dateTd);
        tr.appendChild(actionTd);

        customerList.appendChild(tr);
    });
}
        
displayCustomers();

const downloadButton =
    document.getElementById("downloadButton");
downloadButton.addEventListener(
    "click",
    function () {

        let csv =
            "顧客名,電話番号,購入商品,登録日時\n";

        customers.forEach(function(customer) {

            csv +=
                customer.name + "," +
                customer.phone + "," +
                customer.product + "," +
                (customer.date || "") +
                "\n";

        });

        const blob =
            new Blob(
                ["\uFEFF" + csv],
        {
            type:
            "text/csv;charset=utf-8;"
        }
            );

        const url =
            URL.createObjectURL(blob);

        const a =
            document.createElement("a");

        a.href = url;

        a.download =
            "customers.csv";

        a.click();

        URL.revokeObjectURL(url);

    }
);

const searchBox =
    document.getElementById("searchBox");

searchBox.addEventListener("input", function() {

    displayCustomers();

});

