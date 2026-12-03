import { Elysia } from 'elysia'
import {
  AddressSchema,
  BankAccountSchema,
  EarningsTemplateSchema,
  EarningsTemplateObjectSchema,
  EarningsTemplatesSchema,
  EmployeeSchema,
  EmployeeEarningsTemplatesSchema,
  EmployeeLeaveSchema,
  EmployeeLeaveBalanceSchema,
  EmployeeLeaveBalancesSchema,
  EmployeeLeaveObjectSchema,
  EmployeeLeaveSetupSchema,
  EmployeeLeaveSetupObjectSchema,
  EmployeeLeaveTypeSchema,
  EmployeeLeaveTypeObjectSchema,
  EmployeeLeaveTypesSchema,
  EmployeeLeavesSchema,
  EmployeeObjectSchema,
  EmployeeOpeningBalanceSchema,
  EmployeeOpeningBalancesSchema,
  EmployeeOpeningBalancesObjectSchema,
  EmployeePayTemplateSchema,
  EmployeePayTemplatesSchema,
  EmployeeTaxSchema,
  EmployeeTaxObjectSchema,
  EmployeeWorkingPatternSchema,
  EmployeeWorkingPatternWithWorkingWeeksSchema,
  EmployeeWorkingPatternWithWorkingWeeksObjectSchema,
  EmployeeWorkingPatternWithWorkingWeeksRequestSchema,
  EmployeeWorkingPatternsSchema,
  EmployeeWorkingPatternsObjectSchema,
  EmployeesSchema,
  EmploymentSchema,
  EmploymentObjectSchema,
  InvalidFieldSchema,
  LeavePeriodSchema,
  LeavePeriodsSchema,
  PaginationSchema,
  PaymentMethodSchema,
  PaymentMethodObjectSchema,
  ProblemSchema,
  SalaryAndWageSchema,
  SalaryAndWageObjectSchema,
  SalaryAndWagesSchema,
  TaxCodeSchema,
  WorkingWeekSchema,
  WorkingWeeksSchema,
} from '../../components/schemas'
import { EmployeesModel } from './model'

export const employees = new Elysia()
  .model({
    Address: AddressSchema,
    BankAccount: BankAccountSchema,
    EarningsTemplate: EarningsTemplateSchema,
    EarningsTemplateObject: EarningsTemplateObjectSchema,
    EarningsTemplates: EarningsTemplatesSchema,
    Employee: EmployeeSchema,
    EmployeeEarningsTemplates: EmployeeEarningsTemplatesSchema,
    EmployeeLeave: EmployeeLeaveSchema,
    EmployeeLeaveBalance: EmployeeLeaveBalanceSchema,
    EmployeeLeaveBalances: EmployeeLeaveBalancesSchema,
    EmployeeLeaveObject: EmployeeLeaveObjectSchema,
    EmployeeLeaveSetup: EmployeeLeaveSetupSchema,
    EmployeeLeaveSetupObject: EmployeeLeaveSetupObjectSchema,
    EmployeeLeaveType: EmployeeLeaveTypeSchema,
    EmployeeLeaveTypeObject: EmployeeLeaveTypeObjectSchema,
    EmployeeLeaveTypes: EmployeeLeaveTypesSchema,
    EmployeeLeaves: EmployeeLeavesSchema,
    EmployeeObject: EmployeeObjectSchema,
    EmployeeOpeningBalance: EmployeeOpeningBalanceSchema,
    EmployeeOpeningBalances: EmployeeOpeningBalancesSchema,
    EmployeeOpeningBalancesObject: EmployeeOpeningBalancesObjectSchema,
    EmployeePayTemplate: EmployeePayTemplateSchema,
    EmployeePayTemplates: EmployeePayTemplatesSchema,
    EmployeeTax: EmployeeTaxSchema,
    EmployeeTaxObject: EmployeeTaxObjectSchema,
    EmployeeWorkingPattern: EmployeeWorkingPatternSchema,
    EmployeeWorkingPatternWithWorkingWeeks: EmployeeWorkingPatternWithWorkingWeeksSchema,
    EmployeeWorkingPatternWithWorkingWeeksObject:
      EmployeeWorkingPatternWithWorkingWeeksObjectSchema,
    EmployeeWorkingPatternWithWorkingWeeksRequest:
      EmployeeWorkingPatternWithWorkingWeeksRequestSchema,
    EmployeeWorkingPatterns: EmployeeWorkingPatternsSchema,
    EmployeeWorkingPatternsObject: EmployeeWorkingPatternsObjectSchema,
    Employees: EmployeesSchema,
    Employment: EmploymentSchema,
    EmploymentObject: EmploymentObjectSchema,
    InvalidField: InvalidFieldSchema,
    LeavePeriod: LeavePeriodSchema,
    LeavePeriods: LeavePeriodsSchema,
    Pagination: PaginationSchema,
    PaymentMethod: PaymentMethodSchema,
    PaymentMethodObject: PaymentMethodObjectSchema,
    Problem: ProblemSchema,
    SalaryAndWage: SalaryAndWageSchema,
    SalaryAndWageObject: SalaryAndWageObjectSchema,
    SalaryAndWages: SalaryAndWagesSchema,
    TaxCode: TaxCodeSchema,
    WorkingWeek: WorkingWeekSchema,
    WorkingWeeks: WorkingWeeksSchema,
  })
  .get('/Employees', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EmployeesModel.getEmployeesQuery,
    headers: EmployeesModel.getEmployeesHeaders,
    response: { 200: 'Employees', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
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
      tags: ['PayrollNz'],
      summary: 'Creates an employees',
      operationId: 'createEmployee',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeParams,
    headers: EmployeesModel.getEmployeeHeaders,
    response: { 200: 'EmployeeObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves an employees using a unique employee ID',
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
      tags: ['PayrollNz'],
      summary: 'Updates an existing employee',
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
      tags: ['PayrollNz'],
      summary: 'Creates an employment detail for a specific employee',
      operationId: 'createEmployment',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/Tax', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeTaxParams,
    headers: EmployeesModel.getEmployeeTaxHeaders,
    response: { 200: 'EmployeeTaxObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves tax records for a specific employee',
      operationId: 'getEmployeeTax',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .post('/Employees/:EmployeeID/Tax', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.updateEmployeeTaxParams,
    headers: EmployeesModel.updateEmployeeTaxHeaders,
    body: 'EmployeeTax',
    response: { 200: 'EmployeeTaxObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Updates the tax records for a specific employee',
      description:
        'Replaces the entire EmployeeTax record. This is not a partial update. Any field omitted from the request is treated as null and overwrites the stored value. To change individual fields, GET the current record, merge your changes, remove deprecated fields such as isEligibleForKiwiSaver, and POST the complete object.',
      operationId: 'updateEmployeeTax',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/OpeningBalances', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeOpeningBalancesParams,
    headers: EmployeesModel.getEmployeeOpeningBalancesHeaders,
    response: { 200: 'EmployeeOpeningBalancesObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves the opening balance for a specific employee',
      operationId: 'getEmployeeOpeningBalances',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .post('/Employees/:EmployeeID/OpeningBalances', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.createEmployeeOpeningBalancesParams,
    headers: EmployeesModel.createEmployeeOpeningBalancesHeaders,
    body: 'EmployeeOpeningBalances',
    response: { 200: 'EmployeeOpeningBalancesObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Creates opening balances for a specific employee',
      operationId: 'createEmployeeOpeningBalances',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/Leave', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeLeavesParams,
    headers: EmployeesModel.getEmployeeLeavesHeaders,
    response: { 200: 'EmployeeLeaves' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves leave records for a specific employee',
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
      tags: ['PayrollNz'],
      summary: 'Creates leave records for a specific employee',
      operationId: 'createEmployeeLeave',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .put('/Employees/:EmployeeID/Leave/:LeaveID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.updateEmployeeLeaveParams,
    headers: EmployeesModel.updateEmployeeLeaveHeaders,
    body: 'EmployeeLeave',
    response: { 200: 'EmployeeLeaveObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Updates leave records for a specific employee',
      operationId: 'updateEmployeeLeave',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .delete('/Employees/:EmployeeID/Leave/:LeaveID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.deleteEmployeeLeaveParams,
    headers: EmployeesModel.deleteEmployeeLeaveHeaders,
    response: { 200: 'EmployeeLeaveObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Deletes a leave record for a specific employee',
      operationId: 'deleteEmployeeLeave',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/LeaveBalances', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeLeaveBalancesParams,
    headers: EmployeesModel.getEmployeeLeaveBalancesHeaders,
    response: { 200: 'EmployeeLeaveBalances' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves leave balances for a specific employee',
      operationId: 'getEmployeeLeaveBalances',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .get('/Employees/:EmployeeID/LeavePeriods', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeLeavePeriodsParams,
    query: EmployeesModel.getEmployeeLeavePeriodsQuery,
    headers: EmployeesModel.getEmployeeLeavePeriodsHeaders,
    response: { 200: 'LeavePeriods', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves leave periods for a specific employee',
      operationId: 'getEmployeeLeavePeriods',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .post('/Employees/:EmployeeID/LeaveSetup', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.createEmployeeLeaveSetupParams,
    headers: EmployeesModel.createEmployeeLeaveSetupHeaders,
    body: 'EmployeeLeaveSetup',
    response: { 200: 'EmployeeLeaveSetupObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary:
        'Creates a leave set-up for a specific employee. This is required before viewing, configuring and requesting leave for an employee',
      operationId: 'createEmployeeLeaveSetup',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/LeaveTypes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeLeaveTypesParams,
    headers: EmployeesModel.getEmployeeLeaveTypesHeaders,
    response: { 200: 'EmployeeLeaveTypes', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves leave types for a specific employee',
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
      tags: ['PayrollNz'],
      summary: 'Creates leave type records for a specific employee',
      operationId: 'createEmployeeLeaveType',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/PaymentMethods', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeePaymentMethodParams,
    headers: EmployeesModel.getEmployeePaymentMethodHeaders,
    response: { 200: 'PaymentMethodObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves available payment methods for a specific employee',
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
      tags: ['PayrollNz'],
      summary: 'Creates a payment method for an employee',
      operationId: 'createEmployeePaymentMethod',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/PayTemplates', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeePayTemplatesParams,
    headers: EmployeesModel.getEmployeePayTemplatesHeaders,
    response: { 200: 'EmployeePayTemplates', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves pay templates for a specific employee',
      operationId: 'getEmployeePayTemplates',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .post('/Employees/:EmployeeID/PayTemplates/Earnings', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.createEmployeeEarningsTemplateParams,
    headers: EmployeesModel.createEmployeeEarningsTemplateHeaders,
    body: 'EarningsTemplate',
    response: { 200: 'EarningsTemplateObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Creates earnings template records for an employee',
      operationId: 'createEmployeeEarningsTemplate',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .put(
    '/Employees/:EmployeeID/PayTemplates/Earnings/:PayTemplateEarningID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: EmployeesModel.updateEmployeeEarningsTemplateParams,
      headers: EmployeesModel.updateEmployeeEarningsTemplateHeaders,
      body: 'EarningsTemplate',
      response: { 200: 'EarningsTemplateObject', 400: 'Problem' },
      detail: {
        tags: ['PayrollNz'],
        summary: 'Updates an earnings template records for an employee',
        operationId: 'updateEmployeeEarningsTemplate',
        security: [{ OAuth2: ['payroll.employees'] }],
      },
    },
  )
  .delete(
    '/Employees/:EmployeeID/PayTemplates/Earnings/:PayTemplateEarningID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployeesModel.deleteEmployeeEarningsTemplateParams,
      headers: EmployeesModel.deleteEmployeeEarningsTemplateHeaders,
      response: { 200: 'EarningsTemplateObject' },
      detail: {
        tags: ['PayrollNz'],
        summary: "Deletes an employee's earnings template record",
        operationId: 'deleteEmployeeEarningsTemplate',
        security: [{ OAuth2: ['payroll.employees'] }],
      },
    },
  )
  .post('/Employees/:EmployeeID/PayTemplateEarnings', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.createMultipleEmployeeEarningsTemplateParams,
    headers: EmployeesModel.createMultipleEmployeeEarningsTemplateHeaders,
    body: 'EarningsTemplates',
    response: { 200: 'EmployeeEarningsTemplates', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Creates multiple employee earnings template records for a specific employee',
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
      tags: ['PayrollNz'],
      summary: "Retrieves an employee's salary and wages",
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
      tags: ['PayrollNz'],
      summary: 'Creates an employee salary and wage record',
      operationId: 'createEmployeeSalaryAndWage',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeSalaryAndWageParams,
    headers: EmployeesModel.getEmployeeSalaryAndWageHeaders,
    response: { 200: 'SalaryAndWages' },
    detail: {
      tags: ['PayrollNz'],
      summary:
        "Retrieves an employee's salary and wages record by using a unique salary and wage ID",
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
        tags: ['PayrollNz'],
        summary: "Updates an employee's salary and wages record",
        operationId: 'updateEmployeeSalaryAndWage',
        security: [{ OAuth2: ['payroll.employees'] }],
      },
    },
  )
  .delete('/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.deleteEmployeeSalaryAndWageParams,
    headers: EmployeesModel.deleteEmployeeSalaryAndWageHeaders,
    response: { 200: 'SalaryAndWageObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: "Deletes an employee's salary and wages record",
      operationId: 'deleteEmployeeSalaryAndWage',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get('/Employees/:EmployeeID/Working-Patterns', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.getEmployeeWorkingPatternsParams,
    headers: EmployeesModel.getEmployeeWorkingPatternsHeaders,
    response: { 200: 'EmployeeWorkingPatternsObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: "Retrieves employee's working patterns",
      operationId: 'getEmployeeWorkingPatterns',
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
    },
  })
  .post('/Employees/:EmployeeID/Working-Patterns', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: EmployeesModel.createEmployeeWorkingPatternParams,
    headers: EmployeesModel.createEmployeeWorkingPatternHeaders,
    body: 'EmployeeWorkingPatternWithWorkingWeeksRequest',
    response: { 200: 'EmployeeWorkingPatternWithWorkingWeeksObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Creates an employee working pattern',
      operationId: 'createEmployeeWorkingPattern',
      security: [{ OAuth2: ['payroll.employees'] }],
    },
  })
  .get(
    '/Employees/:EmployeeID/Working-Patterns/:EmployeeWorkingPatternID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployeesModel.getEmployeeWorkingPatternParams,
      headers: EmployeesModel.getEmployeeWorkingPatternHeaders,
      response: { 200: 'EmployeeWorkingPatternWithWorkingWeeksObject' },
      detail: {
        tags: ['PayrollNz'],
        summary: "Retrieves employee's working patterns",
        operationId: 'getEmployeeWorkingPattern',
        security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      },
    },
  )
  .delete(
    '/Employees/:EmployeeID/Working-Patterns/:EmployeeWorkingPatternID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: EmployeesModel.deleteEmployeeWorkingPatternParams,
      headers: EmployeesModel.deleteEmployeeWorkingPatternHeaders,
      response: { 200: 'EmployeeLeaveObject', 400: 'Problem' },
      detail: {
        tags: ['PayrollNz'],
        summary: "deletes employee's working patterns",
        operationId: 'deleteEmployeeWorkingPattern',
        security: [{ OAuth2: ['payroll.employees'] }],
      },
    },
  )
