import { t, type UnwrapSchema } from 'elysia'

export const StatutoryleavesModel = {
  getStatutoryLeaveSummaryParams: t.Object({
    EmployeeID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getStatutoryLeaveSummaryQuery: t.Object({ activeOnly: t.Optional(t.Boolean()) }),
  getStatutoryLeaveSummaryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createEmployeeStatutorySickLeaveHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getEmployeeStatutorySickLeaveParams: t.Object({
    StatutorySickLeaveID: t.String({
      format: 'uuid',
      example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c',
    }),
  }),
  getEmployeeStatutorySickLeaveHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type StatutoryleavesModel = {
  [k in keyof typeof StatutoryleavesModel]: UnwrapSchema<(typeof StatutoryleavesModel)[k]>
}
