import { t, type UnwrapSchema } from 'elysia'
import { EmployeeSchema } from '../../components/schemas'

export const EmployeesModel = {
  getEmployeesQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getEmployeesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createEmployeeHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createEmployeeBody: t.Array(EmployeeSchema),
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
  updateEmployeeBody: t.Array(EmployeeSchema),
} as const

export type EmployeesModel = {
  [k in keyof typeof EmployeesModel]: UnwrapSchema<(typeof EmployeesModel)[k]>
}
