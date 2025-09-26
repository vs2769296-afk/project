import React from 'react';

// Function Component for Factorial
const Factorial = ({ number }) => {
  const calculateFactorial = (n) => {
    if (n < 0) return 'Invalid input: Negative number';
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  };

  return (
    <div className="p-4 bg-blue-100 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-2">Factorial Calculator</h3>
      <p className="text-lg">Factorial of {number} is: <span className="font-semibold">{calculateFactorial(number)}</span></p>
    </div>
  );
};

// Function Component for Calculator
const Calculator = ({ num1, num2, operation }) => {
  const add = (a, b) => a + b;
  const subtract = (a, b) => a - b;
  const multiply = (a, b) => a * b;
  const divide = (a, b) => b !== 0 ? a / b : 'Cannot divide by zero';

  const operations = {
    add: { label: 'Addition', symbol: '+', func: add },
    subtract: { label: 'Subtraction', symbol: '-', func: subtract },
    multiply: { label: 'Multiplication', symbol: '*', func: multiply },
    divide: { label: 'Division', symbol: '/', func: divide },
  };

  if (operation) {
    if (operations[operation]) {
      const { label, symbol, func } = operations[operation];
      return (
        <div className="p-4 bg-green-100 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-2">{label}</h3>
          <p className="text-lg">{num1} {symbol} {num2} = <span className="font-semibold">{func(num1, num2)}</span></p>
        </div>
      );
    } else {
      return (
        <div className="p-4 bg-red-100 rounded-lg shadow-md">
          <p className="text-lg font-semibold">Invalid operation: {operation}</p>
        </div>
      );
    }
  } else {
    return (
      <div className="p-4 bg-yellow-100 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-2">All Operations</h3>
        {Object.entries(operations).map(([op, { label, symbol, func }]) => (
          <p key={op} className="text-lg mb-1">{label}: {num1} {symbol} {num2} = <span className="font-semibold">{func(num1, num2)}</span></p>
        ))}
      </div>
    );
  }
};

// Export both components
export { Factorial, Calculator };
