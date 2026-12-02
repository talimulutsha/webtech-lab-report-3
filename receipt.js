let name = localStorage.getItem("name");
let books = JSON.parse(localStorage.getItem("books"));
let result = "Name: " + name + "<br>Books:<br>";

for (let i = 0; i < books.length; i++) {
    result += books[i] + "<br>";
}

result += "Total Deposit: " + (books.length * 200) + " Taka";
document.getElementById("receipt").innerHTML = result;

function goBack() {
    window.location.href = "index.html";
}