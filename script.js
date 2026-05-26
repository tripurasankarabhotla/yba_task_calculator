function press(value) {
    document.getElementById("display").value += value;
}

function calculate() {
    try {
        let result = document.getElementById("display").value;
        document.getElementById("display").value = eval(result);
    } catch {
        document.getElementById("display").value = "Error";
    }
}

function clearDisplay() {
    document.getElementById("display").value = "";
}
