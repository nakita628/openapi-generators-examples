import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees',
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Employment',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EmploymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Tax',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Tax',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EmployeeTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/OpeningBalances',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/OpeningBalances',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EmployeeOpeningBalancesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Leave',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Leave',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EmployeeLeaveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID/Leave/:LeaveID',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
        LeaveID: Type.String({
          format: 'uuid',
          examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EmployeeLeaveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/Leave/:LeaveID',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
        LeaveID: Type.String({
          format: 'uuid',
          examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/LeaveBalances',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/LeavePeriods',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        startDate: Type.Optional(Type.String({ format: 'date' })),
        endDate: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/LeaveSetup',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EmployeeLeaveSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/LeaveTypes',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/LeaveTypes',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EmployeeLeaveTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/PaymentMethods',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/PaymentMethods',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', PaymentMethodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/PayTemplates',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/PayTemplates/Earnings',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EarningsTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID/PayTemplates/Earnings/:PayTemplateEarningID',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
        PayTemplateEarningID: Type.String({
          format: 'uuid',
          examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EarningsTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/PayTemplates/Earnings/:PayTemplateEarningID',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
        PayTemplateEarningID: Type.String({
          format: 'uuid',
          examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/PayTemplateEarnings',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EarningsTemplatesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/SalaryAndWages',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/SalaryAndWages',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', SalaryAndWageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
        SalaryAndWagesID: Type.String({
          format: 'uuid',
          examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
        SalaryAndWagesID: Type.String({
          format: 'uuid',
          examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', SalaryAndWageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
        SalaryAndWagesID: Type.String({
          format: 'uuid',
          examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Working-Patterns',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Working-Patterns',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'xero-tenant-id': Type.String(),
        'idempotency-key': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EmployeeWorkingPatternWithWorkingWeeksRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Working-Patterns/:EmployeeWorkingPatternID',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
        EmployeeWorkingPatternID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/Working-Patterns/:EmployeeWorkingPatternID',
    tbValidator(
      'param',
      Type.Object({
        EmployeeID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
        EmployeeWorkingPatternID: Type.String({
          format: 'uuid',
          examples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'],
        }),
      }),
    ),
    tbValidator('header', Type.Object({ 'xero-tenant-id': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
