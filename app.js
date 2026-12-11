const TodoInput = document.querySelector("#todo")
const ol = document.querySelector("ol")

const arr = []

function renderTodo() {
    ol.innerHTML = "";

    for (let i = 0; i < arr.length; i++) {
        ol.innerHTML += "<li>" + arr[i] +
        "<button onclick= 'deleteTodo(" + i +")'Delete</button>"+
         "<button onclick= 'editTodo(" + i +")'Edit</button>" + "</li>"
    }
}

