import { t, type UnwrapSchema } from 'elysia'
import { TimesheetSchema } from '../../components/schemas'

export const TimesheetsModel = {
  getTimesheetsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getTimesheetsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createTimesheetHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createTimesheetBody: t.Array(TimesheetSchema),
  getTimesheetParams: t.Object({
    TimesheetID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getTimesheetHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateTimesheetParams: t.Object({
    TimesheetID: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  updateTimesheetHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateTimesheetBody: t.Array(TimesheetSchema),
} as const

export type TimesheetsModel = {
  [k in keyof typeof TimesheetsModel]: UnwrapSchema<(typeof TimesheetsModel)[k]>
}
