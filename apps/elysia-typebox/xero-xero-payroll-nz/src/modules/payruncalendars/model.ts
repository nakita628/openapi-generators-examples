import { t, type UnwrapSchema } from 'elysia'

export const PayruncalendarsModel = {
  getPayRunCalendarsQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getPayRunCalendarsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createPayRunCalendarHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getPayRunCalendarParams: t.Object({ PayrollCalendarID: t.String({ format: 'uuid' }) }),
  getPayRunCalendarHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type PayruncalendarsModel = {
  [k in keyof typeof PayruncalendarsModel]: UnwrapSchema<(typeof PayruncalendarsModel)[k]>
}
