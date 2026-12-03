import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  EmployeeSchema,
  EmploymentSchema,
  EmployeeTaxSchema,
  EmployeeOpeningBalancesSchema,
  EmployeeLeaveSchema,
  EmployeeLeaveSetupSchema,
  EmployeeLeaveTypeSchema,
  EarningsTemplatesSchema,
  EarningsTemplateSchema,
  PaymentMethodSchema,
  SalaryAndWageSchema,
  EmployeeWorkingPatternWithWorkingWeeksRequestSchema,
} from '../components'

export const employeesHandler = new Hono()
  .get(
    '/Employees',
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees',
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Employment',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EmploymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Tax',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Tax',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EmployeeTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/OpeningBalances',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/OpeningBalances',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EmployeeOpeningBalancesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Leave',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Leave',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EmployeeLeaveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID/Leave/:LeaveID',
    sValidator('param', type({ EmployeeID: 'string.uuid', LeaveID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EmployeeLeaveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/Leave/:LeaveID',
    sValidator('param', type({ EmployeeID: 'string.uuid', LeaveID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/LeaveBalances',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/LeavePeriods',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/LeaveSetup',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EmployeeLeaveSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/LeaveTypes',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/LeaveTypes',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EmployeeLeaveTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/PaymentMethods',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/PaymentMethods',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', PaymentMethodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/PayTemplates',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/PayTemplates/Earnings',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EarningsTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID/PayTemplates/Earnings/:PayTemplateEarningID',
    sValidator('param', type({ EmployeeID: 'string.uuid', PayTemplateEarningID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EarningsTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/PayTemplates/Earnings/:PayTemplateEarningID',
    sValidator('param', type({ EmployeeID: 'string.uuid', PayTemplateEarningID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/PayTemplateEarnings',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EarningsTemplatesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/SalaryAndWages',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/SalaryAndWages',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', SalaryAndWageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    sValidator('param', type({ EmployeeID: 'string.uuid', SalaryAndWagesID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    sValidator('param', type({ EmployeeID: 'string.uuid', SalaryAndWagesID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', SalaryAndWageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    sValidator('param', type({ EmployeeID: 'string.uuid', SalaryAndWagesID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Working-Patterns',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Working-Patterns',
    sValidator('param', type({ EmployeeID: 'string.uuid' })),
    sValidator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    sValidator('json', EmployeeWorkingPatternWithWorkingWeeksRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Working-Patterns/:EmployeeWorkingPatternID',
    sValidator(
      'param',
      type({ EmployeeID: 'string.uuid', EmployeeWorkingPatternID: 'string.uuid' }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/Working-Patterns/:EmployeeWorkingPatternID',
    sValidator(
      'param',
      type({ EmployeeID: 'string.uuid', EmployeeWorkingPatternID: 'string.uuid' }),
    ),
    sValidator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
