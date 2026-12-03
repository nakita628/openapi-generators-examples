import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  BankAccountSchema,
  ContractTypeSchema,
  ContractsSchema,
  DevelopmentalRoleDetailsSchema,
  EarningsTemplateSchema,
  EarningsTemplateObjectSchema,
  EarningsTemplatesSchema,
  EmployeeSchema,
  EmployeeLeaveSchema,
  EmployeeLeaveBalanceSchema,
  EmployeeLeaveBalancesSchema,
  EmployeeLeaveObjectSchema,
  EmployeeLeaveTypeSchema,
  EmployeeLeaveTypeObjectSchema,
  EmployeeLeaveTypesSchema,
  EmployeeLeavesSchema,
  EmployeeObjectSchema,
  EmployeeOpeningBalancesSchema,
  EmployeeOpeningBalancesObjectSchema,
  EmployeePayTemplateSchema,
  EmployeePayTemplateObjectSchema,
  EmployeePayTemplatesSchema,
  EmployeeStatutoryLeaveBalanceSchema,
  EmployeeStatutoryLeaveBalanceObjectSchema,
  EmployeeTaxSchema,
  EmployeeTaxObjectSchema,
  EmployeesSchema,
  EmploymentSchema,
  EmploymentObjectSchema,
  EmploymentStatusSchema,
  InvalidFieldSchema,
  LeavePeriodSchema,
  LeavePeriodsSchema,
  NICategorySchema,
  NICategoryLetterSchema,
  PaginationSchema,
  PaymentMethodSchema,
  PaymentMethodObjectSchema,
  ProblemSchema,
  SalaryAndWageSchema,
  SalaryAndWageObjectSchema,
  SalaryAndWagesSchema,
} from '../../components/schemas'
import { EmployeesModel } from './model'

export const employees = new Elysia()
  .model({
    Address: AddressSchema,
    BankAccount: BankAccountSchema,
    ContractType: ContractTypeSchema,
    Contracts: ContractsSchema,
    DevelopmentalRoleDetails: DevelopmentalRoleDetailsSchema,
    EarningsTemplate: EarningsTemplateSchema,
    EarningsTemplateObject: EarningsTemplateObjectSchema,
    EarningsTemplates: EarningsTemplatesSchema,
    Employee: EmployeeSchema,
    EmployeeLeave: EmployeeLeaveSchema,
    EmployeeLeaveBalance: EmployeeLeaveBalanceSchema,
    EmployeeLeaveBalances: EmployeeLeaveBalancesSchema,
    EmployeeLeaveObject: EmployeeLeaveObjectSchema,
    EmployeeLeaveType: EmployeeLeaveTypeSchema,
    EmployeeLeaveTypeObject: EmployeeLeaveTypeObjectSchema,
    EmployeeLeaveTypes: EmployeeLeaveTypesSchema,
    EmployeeLeaves: EmployeeLeavesSchema,
    EmployeeObject: EmployeeObjectSchema,
    EmployeeOpeningBalances: EmployeeOpeningBalancesSchema,
    EmployeeOpeningBalancesObject: EmployeeOpeningBalancesObjectSchema,
    EmployeePayTemplate: EmployeePayTemplateSchema,
    EmployeePayTemplateObject: EmployeePayTemplateObjectSchema,
    EmployeePayTemplates: EmployeePayTemplatesSchema,
    EmployeeStatutoryLeaveBalance: EmployeeStatutoryLeaveBalanceSchema,
    EmployeeStatutoryLeaveBalanceObject: EmployeeStatutoryLeaveBalanceObjectSchema,
    EmployeeTax: EmployeeTaxSchema,
    EmployeeTaxObject: EmployeeTaxObjectSchema,
    Employees: EmployeesSchema,
    Employment: EmploymentSchema,
    EmploymentObject: EmploymentObjectSchema,
    EmploymentStatus: EmploymentStatusSchema,
    InvalidField: InvalidFieldSchema,
    LeavePeriod: LeavePeriodSchema,
    LeavePeriods: LeavePeriodsSchema,
    NICategory: NICategorySchema,
    NICategoryLetter: NICategoryLetterSchema,
    Pagination: PaginationSchema,
    PaymentMethod: PaymentMethodSchema,
    PaymentMethodObject: PaymentMethodObjectSchema,
    Problem: ProblemSchema,
    SalaryAndWage: SalaryAndWageSchema,
    SalaryAndWageObject: SalaryAndWageObjectSchema,
    SalaryAndWages: SalaryAndWagesSchema,
  })
  .get('/Employees', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EmployeesModel.getEmployeesQuery,
    headers: EmployeesModel.getEmployeesHeaders,
    response: { 200: 'Employees', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Retrieves employees',
      operationId: 'getEmployees',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .post('/Employees', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EmployeesModel.createEmployeeHeaders,
    body: 'Employee',
    response: { 200: 'EmployeeObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Creates employees',
      operationId: 'createEmployee',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeParams,
    headers: EmployeesModel.getEmployeeHeaders,
    response: { 200: 'EmployeeObject' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Retrieves specific employees by using a unique employee ID',
      operationId: 'getEmployee',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .put('/Employees/:EmployeeID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.updateEmployeeParams,
    headers: EmployeesModel.updateEmployeeHeaders,
    body: 'Employee',
    response: { 200: 'EmployeeObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: "Updates a specific employee's detail",
      operationId: 'updateEmployee',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .post('/Employees/:EmployeeID/Employment', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.createEmploymentParams,
    headers: EmployeesModel.createEmploymentHeaders,
    body: 'Employment',
    response: { 200: 'EmploymentObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Creates employment detail for a specific employee using a unique employee ID',
      operationId: 'createEmployment',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/Tax', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeTaxParams,
    headers: EmployeesModel.getEmployeeTaxHeaders,
    response: { 200: 'EmployeeTaxObject' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Retrieves tax records for a specific employee using a unique employee ID',
      operationId: 'getEmployeeTax',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .get('/Employees/:EmployeeID/ukopeningbalances', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeOpeningBalancesParams,
    headers: EmployeesModel.getEmployeeOpeningBalancesHeaders,
    response: { 200: 'EmployeeOpeningBalancesObject' },
    detail: {
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's openingbalances using a unique employee ID",
      operationId: 'getEmployeeOpeningBalances',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .put('/Employees/:EmployeeID/ukopeningbalances', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.updateEmployeeOpeningBalancesParams,
    headers: EmployeesModel.updateEmployeeOpeningBalancesHeaders,
    body: 'EmployeeOpeningBalances',
    response: { 200: 'EmployeeOpeningBalancesObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: "Updates a specific employee's opening balances",
      operationId: 'updateEmployeeOpeningBalances',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .post('/Employees/:EmployeeID/ukopeningbalances', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.createEmployeeOpeningBalancesParams,
    headers: EmployeesModel.createEmployeeOpeningBalancesHeaders,
    body: 'EmployeeOpeningBalances',
    response: { 200: 'EmployeeOpeningBalancesObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Creates an opening balance for a specific employee',
      operationId: 'createEmployeeOpeningBalances',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/Leave', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeLeavesParams,
    headers: EmployeesModel.getEmployeeLeavesHeaders,
    response: { 200: 'EmployeeLeaves' },
    detail: {
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave records using a unique employee ID",
      operationId: 'getEmployeeLeaves',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .post('/Employees/:EmployeeID/Leave', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.createEmployeeLeaveParams,
    headers: EmployeesModel.createEmployeeLeaveHeaders,
    body: 'EmployeeLeave',
    response: { 200: 'EmployeeLeaveObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Creates leave records for a specific employee',
      operationId: 'createEmployeeLeave',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/Leave/:LeaveID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeLeaveParams,
    headers: EmployeesModel.getEmployeeLeaveHeaders,
    response: { 200: 'EmployeeLeaveObject' },
    detail: {
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave record using a unique employee ID",
      operationId: 'getEmployeeLeave',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .put('/Employees/:EmployeeID/Leave/:LeaveID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.updateEmployeeLeaveParams,
    headers: EmployeesModel.updateEmployeeLeaveHeaders,
    body: 'EmployeeLeave',
    response: { 200: 'EmployeeLeaveObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: "Updates a specific employee's leave records",
      operationId: 'updateEmployeeLeave',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .delete('/Employees/:EmployeeID/Leave/:LeaveID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.deleteEmployeeLeaveParams,
    headers: EmployeesModel.deleteEmployeeLeaveHeaders,
    response: { 200: 'EmployeeLeaveObject' },
    detail: {
      tags: ['PayrollUk'],
      summary: "Deletes a specific employee's leave record",
      operationId: 'deleteEmployeeLeave',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/LeaveBalances', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeLeaveBalancesParams,
    headers: EmployeesModel.getEmployeeLeaveBalancesHeaders,
    response: { 200: 'EmployeeLeaveBalances' },
    detail: {
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave balances using a unique employee ID",
      operationId: 'getEmployeeLeaveBalances',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .get('/Employees/:EmployeeID/StatutoryLeaveBalance', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeStatutoryLeaveBalancesParams,
    query: EmployeesModel.getEmployeeStatutoryLeaveBalancesQuery,
    headers: EmployeesModel.getEmployeeStatutoryLeaveBalancesHeaders,
    response: { 200: 'EmployeeStatutoryLeaveBalanceObject' },
    detail: {
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave balances using a unique employee ID",
      operationId: 'getEmployeeStatutoryLeaveBalances',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .get('/Employees/:EmployeeID/LeavePeriods', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeLeavePeriodsParams,
    query: EmployeesModel.getEmployeeLeavePeriodsQuery,
    headers: EmployeesModel.getEmployeeLeavePeriodsHeaders,
    response: { 200: 'LeavePeriods', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave periods using a unique employee ID",
      operationId: 'getEmployeeLeavePeriods',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .get('/Employees/:EmployeeID/LeaveTypes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeLeaveTypesParams,
    headers: EmployeesModel.getEmployeeLeaveTypesHeaders,
    response: { 200: 'EmployeeLeaveTypes', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's leave types using a unique employee ID",
      operationId: 'getEmployeeLeaveTypes',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .post('/Employees/:EmployeeID/LeaveTypes', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.createEmployeeLeaveTypeParams,
    headers: EmployeesModel.createEmployeeLeaveTypeHeaders,
    body: 'EmployeeLeaveType',
    response: { 200: 'EmployeeLeaveTypeObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Creates employee leave type records',
      operationId: 'createEmployeeLeaveType',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/PaymentMethods', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeePaymentMethodParams,
    headers: EmployeesModel.getEmployeePaymentMethodHeaders,
    response: { 200: 'PaymentMethodObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's payment method using a unique employee ID",
      operationId: 'getEmployeePaymentMethod',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .post('/Employees/:EmployeeID/PaymentMethods', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.createEmployeePaymentMethodParams,
    headers: EmployeesModel.createEmployeePaymentMethodHeaders,
    body: 'PaymentMethod',
    response: { 200: 'PaymentMethodObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Creates an employee payment method',
      operationId: 'createEmployeePaymentMethod',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/PayTemplates', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeePayTemplateParams,
    headers: EmployeesModel.getEmployeePayTemplateHeaders,
    response: { 200: 'EmployeePayTemplateObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific employee pay templates using a unique employee ID',
      operationId: 'getEmployeePayTemplate',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .post('/Employees/:EmployeeID/PayTemplates/earnings', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.createEmployeeEarningsTemplateParams,
    headers: EmployeesModel.createEmployeeEarningsTemplateHeaders,
    body: 'EarningsTemplate',
    response: { 200: 'EarningsTemplateObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Creates an earnings template records for a specific employee',
      operationId: 'createEmployeeEarningsTemplate',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .put(
    '/Employees/:EmployeeID/PayTemplates/earnings/:PayTemplateEarningID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EmployeesModel.updateEmployeeEarningsTemplateParams,
      headers: EmployeesModel.updateEmployeeEarningsTemplateHeaders,
      body: 'EarningsTemplate',
      response: { 200: 'EarningsTemplateObject', 400: 'Problem' },
      detail: {
        tags: ['PayrollUk'],
        summary: "Updates a specific employee's earnings template records",
        operationId: 'updateEmployeeEarningsTemplate',
        security: [{ OAuth2: ['payroll.employees'] }],
      },
    },
  )
  .delete(
    '/Employees/:EmployeeID/PayTemplates/earnings/:PayTemplateEarningID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployeesModel.deleteEmployeeEarningsTemplateParams,
      headers: EmployeesModel.deleteEmployeeEarningsTemplateHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['PayrollUk'],
        summary: "Deletes a specific employee's earnings template record",
        operationId: 'deleteEmployeeEarningsTemplate',
        security: [{ OAuth2: ['payroll.employees'] }],
      },
    },
  )
  .post('/Employees/:EmployeeID/paytemplateearnings', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.createMultipleEmployeeEarningsTemplateParams,
    headers: EmployeesModel.createMultipleEmployeeEarningsTemplateHeaders,
    body: 'EarningsTemplates',
    response: { 200: 'EmployeePayTemplates', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary:
        'Creates multiple earnings template records for a specific employee using a unique employee ID',
      operationId: 'createMultipleEmployeeEarningsTemplate',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/SalaryAndWages', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeSalaryAndWagesParams,
    query: EmployeesModel.getEmployeeSalaryAndWagesQuery,
    headers: EmployeesModel.getEmployeeSalaryAndWagesHeaders,
    response: { 200: 'SalaryAndWages', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: "Retrieves a specific employee's salary and wages by using a unique employee ID",
      operationId: 'getEmployeeSalaryAndWages',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .post('/Employees/:EmployeeID/SalaryAndWages', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.createEmployeeSalaryAndWageParams,
    headers: EmployeesModel.createEmployeeSalaryAndWageHeaders,
    body: 'SalaryAndWage',
    response: { 200: 'SalaryAndWageObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Creates a salary and wage record for a specific employee',
      operationId: 'createEmployeeSalaryAndWage',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeSalaryAndWageParams,
    headers: EmployeesModel.getEmployeeSalaryAndWageHeaders,
    response: { 200: 'SalaryAndWages' },
    detail: {
      tags: ['PayrollUk'],
      summary:
        'Retrieves a specific salary and wages record for a specific employee using a unique salary and wage id',
      operationId: 'getEmployeeSalaryAndWage',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .put(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EmployeesModel.updateEmployeeSalaryAndWageParams,
      headers: EmployeesModel.updateEmployeeSalaryAndWageHeaders,
      body: 'SalaryAndWage',
      response: { 200: 'SalaryAndWageObject', 400: 'Problem' },
      detail: {
        tags: ['PayrollUk'],
        summary: 'Updates salary and wages record for a specific employee',
        operationId: 'updateEmployeeSalaryAndWage',
        security: [{ OAuth2: ['payroll.employees'] }],
      },
    },
  )
  .delete('/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.deleteEmployeeSalaryAndWageParams,
    headers: EmployeesModel.deleteEmployeeSalaryAndWageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Deletes a salary and wages record for a specific employee',
      operationId: 'deleteEmployeeSalaryAndWage',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
