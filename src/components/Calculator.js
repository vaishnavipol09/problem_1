import React, { Component } from "react";

class Calculator extends Component {
  constructor(props) {
    super(props);
    this.state = {
      a: "",
      b: "",
      operation: "add",
      result: null,
    };
  }

  calculate = () => {
    const { a, b, operation } = this.state;

    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      this.setState({ result: "Invalid Input" });
      return;
    }

    let res = 0;

    switch (operation) {
      case "add":
        res = numA + numB;
        break;
      case "sub":
        res = numA - numB;
        break;
      case "mul":
        res = numA * numB;
        break;
      case "div":
        res = numB !== 0 ? numA / numB : "Cannot divide by 0";
        break;
      default:
        res = "Unknown Operation";
    }

    this.setState({ result: res });
  };

  render() {
    return (
      <div className="calc-container">
        <h2 className="title">React Mini Calculator</h2>

        <div className="input-group">
          <label>Enter A:</label>
          <input
            type="number"
            value={this.state.a}
            onChange={(e) => this.setState({ a: e.target.value })}
          />
        </div>

        <div className="input-group">
          <label>Enter B:</label>
          <input
            type="number"
            value={this.state.b}
            onChange={(e) => this.setState({ b: e.target.value })}
          />
        </div>

        <div className="input-group">
          <label>Select Operation:</label>
          <select
            value={this.state.operation}
            onChange={(e) => this.setState({ operation: e.target.value })}
          >
            <option value="add">Addition (+)</option>
            <option value="sub">Subtraction (−)</option>
            <option value="mul">Multiplication (×)</option>
            <option value="div">Division (÷)</option>
          </select>
        </div>

        <button className="calc-btn" onClick={this.calculate}>
          Calculate
        </button>

        {this.state.result !== null && (
          <div className="result-box">
            Result: <span>{this.state.result}</span>
          </div>
        )}
      </div>
    );
  }
}

export default Calculator;
