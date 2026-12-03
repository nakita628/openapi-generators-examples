import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        filter: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees',
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Employment',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EmploymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Tax',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Tax',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EmployeeTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/OpeningBalances',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/OpeningBalances',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EmployeeOpeningBalancesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Leave',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Leave',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EmployeeLeaveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID/Leave/:LeaveID',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        LeaveID: z.uuid().meta({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EmployeeLeaveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/Leave/:LeaveID',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        LeaveID: z.uuid().meta({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/LeaveBalances',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/LeavePeriods',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({ startDate: z.iso.date().exactOptional(), endDate: z.iso.date().exactOptional() }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/LeaveSetup',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EmployeeLeaveSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/LeaveTypes',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/LeaveTypes',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EmployeeLeaveTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/PaymentMethods',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/PaymentMethods',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', PaymentMethodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/PayTemplates',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/PayTemplates/Earnings',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EarningsTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID/PayTemplates/Earnings/:PayTemplateEarningID',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        PayTemplateEarningID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EarningsTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/PayTemplates/Earnings/:PayTemplateEarningID',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        PayTemplateEarningID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/PayTemplateEarnings',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EarningsTemplatesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/SalaryAndWages',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/SalaryAndWages',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', SalaryAndWageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        SalaryAndWagesID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        SalaryAndWagesID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', SalaryAndWageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        SalaryAndWagesID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Working-Patterns',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Working-Patterns',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    sValidator('json', EmployeeWorkingPatternWithWorkingWeeksRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Working-Patterns/:EmployeeWorkingPatternID',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        EmployeeWorkingPatternID: z
          .uuid()
          .meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/Working-Patterns/:EmployeeWorkingPatternID',
    sValidator(
      'param',
      z.object({
        EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        EmployeeWorkingPatternID: z
          .uuid()
          .meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'] }),
      }),
    ),
    sValidator('header', z.object({ 'xero-tenant-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
