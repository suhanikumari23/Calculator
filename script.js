const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

let currentValue = "0";
let previousValue = null;
let operator = null;
let resetScreen = false;

function updateDisplay() {
    currentDisplay.textContent = currentValue;
}

function appendNumber(number) {
    if (currentValue === "Error") {
        currentValue = "0";
    }

    if (resetScreen) {
        currentValue = number;
        resetScreen = false;
    } else {
        currentValue =
            currentValue === "0" ? number : currentValue + number;
    }

    updateDisplay();
}

function chooseOperator(op) {
    if (currentValue === "Error") return;

    if (operator !== null && !resetScreen) {
        calculate();
    }

    previousValue = parseFloat(currentValue);
    operator = op;

    previousDisplay.textContent =
        previousValue + " " + op;

    resetScreen = true;
}

function calculate() {
    if (operator === null || resetScreen) return;

    const current = parseFloat(currentValue);
    let result;

    switch (operator) {
        case "+":
            result = previousValue + current;
            break;

        case "-":
            result = previousValue - current;
            break;

        case "*":
            result = previousValue * current;
            break;

        case "/":
            if (current === 0) {
                currentValue = "Error";
                previousDisplay.textContent = "";
                operator = null;
                previousValue = null;
                resetScreen = true;
                updateDisplay();
                return;
            }
            result = previousValue / current;
            break;
    }

    currentValue = String(
        Number.parseFloat(result.toPrecision(12))
    );

    previousDisplay.textContent = "";
    operator = null;
    previousValue = null;
    resetScreen = true;

    updateDisplay();
}

function clearCalculator() {
    currentValue = "0";
    previousValue = null;
    operator = null;
    resetScreen = false;

    previousDisplay.textContent = "";
    updateDisplay();
}

function deleteNumber() {
    if (resetScreen || currentValue === "Error") {
        currentValue = "0";
        resetScreen = false;
    } else {
        currentValue = currentValue.slice(0, -1) || "0";
    }

    updateDisplay();
}

function addDecimal() {
    if (resetScreen || currentValue === "Error") {
        currentValue = "0";
        resetScreen = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

function percentage() {
    if (currentValue === "Error") return;

    currentValue = String(parseFloat(currentValue) / 100);
    updateDisplay();
}

function toggleSign() {
    if (currentValue === "Error" || currentValue === "0") return;

    currentValue = String(-parseFloat(currentValue));
    updateDisplay();
}

// Button click events
document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

document.querySelectorAll("[data-action]").forEach(button => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;

        switch (action) {
            case "clear":
                clearCalculator();
                break;
            case "delete":
                deleteNumber();
                break;
            case "decimal":
                addDecimal();
                break;
            case "percent":
                percentage();
                break;
            case "sign":
                toggleSign();
                break;
            case "calculate":
                calculate();
                break;
        }
    });
});