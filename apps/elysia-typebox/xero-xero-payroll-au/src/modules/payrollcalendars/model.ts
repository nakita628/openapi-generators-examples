import { t, type UnwrapSchema } from 'elysia'
import { PayrollCalendarSchema } from '../../components/schemas'

export const PayrollcalendarsModel = {
  getPayrollCalendarsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getPayrollCalendarsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createPayrollCalendarHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createPayrollCalendarBody: t.Array(PayrollCalendarSchema),
  getPayrollCalendarParams: t.Object({
    PayrollCalendarID: t.String({
      format: 'uuid',
      example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c',
    }),
  }),
  getPayrollCalendarHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type PayrollcalendarsModel = {
  [k in keyof typeof PayrollcalendarsModel]: UnwrapSchema<(typeof PayrollcalendarsModel)[k]>
}
