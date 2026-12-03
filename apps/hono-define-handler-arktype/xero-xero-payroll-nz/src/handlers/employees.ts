import { Hono } from 'hono'
import {
  getEmployeesHandler,
  postEmployeesHandler,
  getEmployeesEmployeeIDHandler,
  putEmployeesEmployeeIDHandler,
  postEmployeesEmployeeIDEmploymentHandler,
  getEmployeesEmployeeIDTaxHandler,
  postEmployeesEmployeeIDTaxHandler,
  getEmployeesEmployeeIDOpeningBalancesHandler,
  postEmployeesEmployeeIDOpeningBalancesHandler,
  getEmployeesEmployeeIDLeaveHandler,
  postEmployeesEmployeeIDLeaveHandler,
  putEmployeesEmployeeIDLeaveLeaveIDHandler,
  deleteEmployeesEmployeeIDLeaveLeaveIDHandler,
  getEmployeesEmployeeIDLeaveBalancesHandler,
  getEmployeesEmployeeIDLeavePeriodsHandler,
  postEmployeesEmployeeIDLeaveSetupHandler,
  getEmployeesEmployeeIDLeaveTypesHandler,
  postEmployeesEmployeeIDLeaveTypesHandler,
  getEmployeesEmployeeIDPaymentMethodsHandler,
  postEmployeesEmployeeIDPaymentMethodsHandler,
  getEmployeesEmployeeIDPayTemplatesHandler,
  postEmployeesEmployeeIDPayTemplatesEarningsHandler,
  putEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDHandler,
  deleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDHandler,
  postEmployeesEmployeeIDPayTemplateEarningsHandler,
  getEmployeesEmployeeIDSalaryAndWagesHandler,
  postEmployeesEmployeeIDSalaryAndWagesHandler,
  getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler,
  putEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler,
  deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler,
  getEmployeesEmployeeIDWorkingPatternsHandler,
  postEmployeesEmployeeIDWorkingPatternsHandler,
  getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDHandler,
  deleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDHandler,
} from '../routes'

export const employeesHandler = new Hono()
  .get(
    '/Employees',
    getEmployeesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employees',
    postEmployeesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employees/:EmployeeID',
    getEmployeesEmployeeIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employees/:EmployeeID',
    putEmployeesEmployeeIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employees/:EmployeeID/Employment',
    postEmployeesEmployeeIDEmploymentHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employees/:EmployeeID/Tax',
    getEmployeesEmployeeIDTaxHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employees/:EmployeeID/Tax',
    postEmployeesEmployeeIDTaxHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employees/:EmployeeID/OpeningBalances',
    getEmployeesEmployeeIDOpeningBalancesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employees/:EmployeeID/OpeningBalances',
    postEmployeesEmployeeIDOpeningBalancesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employees/:EmployeeID/Leave',
    getEmployeesEmployeeIDLeaveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employees/:EmployeeID/Leave',
    postEmployeesEmployeeIDLeaveHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employees/:EmployeeID/Leave/:LeaveID',
    putEmployeesEmployeeIDLeaveLeaveIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Employees/:EmployeeID/Leave/:LeaveID',
    deleteEmployeesEmployeeIDLeaveLeaveIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employees/:EmployeeID/LeaveBalances',
    getEmployeesEmployeeIDLeaveBalancesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employees/:EmployeeID/LeavePeriods',
    getEmployeesEmployeeIDLeavePeriodsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employees/:EmployeeID/LeaveSetup',
    postEmployeesEmployeeIDLeaveSetupHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employees/:EmployeeID/LeaveTypes',
    getEmployeesEmployeeIDLeaveTypesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employees/:EmployeeID/LeaveTypes',
    postEmployeesEmployeeIDLeaveTypesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employees/:EmployeeID/PaymentMethods',
    getEmployeesEmployeeIDPaymentMethodsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employees/:EmployeeID/PaymentMethods',
    postEmployeesEmployeeIDPaymentMethodsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employees/:EmployeeID/PayTemplates',
    getEmployeesEmployeeIDPayTemplatesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employees/:EmployeeID/PayTemplates/Earnings',
    postEmployeesEmployeeIDPayTemplatesEarningsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employees/:EmployeeID/PayTemplates/Earnings/:PayTemplateEarningID',
    putEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employees/:EmployeeID/PayTemplates/Earnings/:PayTemplateEarningID',
    deleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/Employees/:EmployeeID/PayTemplateEarnings',
    postEmployeesEmployeeIDPayTemplateEarningsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employees/:EmployeeID/SalaryAndWages',
    getEmployeesEmployeeIDSalaryAndWagesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employees/:EmployeeID/SalaryAndWages',
    postEmployeesEmployeeIDSalaryAndWagesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    putEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Employees/:EmployeeID/Working-Patterns',
    getEmployeesEmployeeIDWorkingPatternsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Employees/:EmployeeID/Working-Patterns',
    postEmployeesEmployeeIDWorkingPatternsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Employees/:EmployeeID/Working-Patterns/:EmployeeWorkingPatternID',
    getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/Employees/:EmployeeID/Working-Patterns/:EmployeeWorkingPatternID',
    deleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
