import { t, type UnwrapSchema } from 'elysia'

export const EmployeesModel = {
  getEmployeesQuery: t.Object({
    filter: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getEmployeesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createEmployeeHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getEmployeeParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getEmployeeHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateEmployeeParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  updateEmployeeHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createEmploymentParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  createEmploymentHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getEmployeeTaxParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getEmployeeTaxHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateEmployeeTaxParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  updateEmployeeTaxHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getEmployeeOpeningBalancesParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getEmployeeOpeningBalancesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createEmployeeOpeningBalancesParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  createEmployeeOpeningBalancesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getEmployeeLeavesParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getEmployeeLeavesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createEmployeeLeaveParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  createEmployeeLeaveHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateEmployeeLeaveParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
    LeaveID: t.String({ format: 'uuid', example: 'c4be24e5-e840-4c92-9eaa-2d86cd596314' }),
  }),
  updateEmployeeLeaveHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteEmployeeLeaveParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
    LeaveID: t.String({ format: 'uuid', example: 'c4be24e5-e840-4c92-9eaa-2d86cd596314' }),
  }),
  deleteEmployeeLeaveHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getEmployeeLeaveBalancesParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getEmployeeLeaveBalancesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getEmployeeLeavePeriodsParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getEmployeeLeavePeriodsQuery: t.Object({
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
  }),
  getEmployeeLeavePeriodsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createEmployeeLeaveSetupParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  createEmployeeLeaveSetupHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getEmployeeLeaveTypesParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getEmployeeLeaveTypesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createEmployeeLeaveTypeParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  createEmployeeLeaveTypeHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getEmployeePaymentMethodParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getEmployeePaymentMethodHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createEmployeePaymentMethodParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  createEmployeePaymentMethodHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getEmployeePayTemplatesParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getEmployeePayTemplatesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createEmployeeEarningsTemplateParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  createEmployeeEarningsTemplateHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateEmployeeEarningsTemplateParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
    PayTemplateEarningID: t.String({
      format: 'uuid',
      example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    }),
  }),
  updateEmployeeEarningsTemplateHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteEmployeeEarningsTemplateParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
    PayTemplateEarningID: t.String({
      format: 'uuid',
      example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    }),
  }),
  deleteEmployeeEarningsTemplateHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createMultipleEmployeeEarningsTemplateParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  createMultipleEmployeeEarningsTemplateHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getEmployeeSalaryAndWagesParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getEmployeeSalaryAndWagesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getEmployeeSalaryAndWagesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createEmployeeSalaryAndWageParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  createEmployeeSalaryAndWageHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getEmployeeSalaryAndWageParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
    SalaryAndWagesID: t.String({ format: 'uuid', example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' }),
  }),
  getEmployeeSalaryAndWageHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateEmployeeSalaryAndWageParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
    SalaryAndWagesID: t.String({ format: 'uuid', example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' }),
  }),
  updateEmployeeSalaryAndWageHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteEmployeeSalaryAndWageParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
    SalaryAndWagesID: t.String({ format: 'uuid', example: '3fa85f64-5717-4562-b3fc-2c963f66afa6' }),
  }),
  deleteEmployeeSalaryAndWageHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getEmployeeWorkingPatternsParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getEmployeeWorkingPatternsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createEmployeeWorkingPatternParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  createEmployeeWorkingPatternHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getEmployeeWorkingPatternParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
    EmployeeWorkingPatternID: t.String({
      format: 'uuid',
      example: '4ff1e5cc-9835-40d5-bb18-09f3b118db9c',
    }),
  }),
  getEmployeeWorkingPatternHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  deleteEmployeeWorkingPatternParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
    EmployeeWorkingPatternID: t.String({
      format: 'uuid',
      example: '4ff1e5cc-9835-40d5-bb18-09f3b118db9c',
    }),
  }),
  deleteEmployeeWorkingPatternHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type EmployeesModel = {
  [k in keyof typeof EmployeesModel]: UnwrapSchema<(typeof EmployeesModel)[k]>
}
