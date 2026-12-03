import { t, type UnwrapSchema } from 'elysia'

export const TimesheetsModel = {
  getTimesheetsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    status: t.Optional(t.String()),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getTimesheetsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createTimesheetHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getTimesheetParams: t.Object({ TimesheetID: t.String({ format: 'uuid' }) }),
  getTimesheetHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  deleteTimesheetParams: t.Object({ TimesheetID: t.String({ format: 'uuid' }) }),
  deleteTimesheetHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createTimesheetLineParams: t.Object({ TimesheetID: t.String({ format: 'uuid' }) }),
  createTimesheetLineHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  approveTimesheetParams: t.Object({ TimesheetID: t.String({ format: 'uuid' }) }),
  approveTimesheetHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  revertTimesheetParams: t.Object({ TimesheetID: t.String({ format: 'uuid' }) }),
  revertTimesheetHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateTimesheetLineParams: t.Object({
    TimesheetID: t.String({ format: 'uuid' }),
    TimesheetLineID: t.String({ format: 'uuid' }),
  }),
  updateTimesheetLineHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteTimesheetLineParams: t.Object({
    TimesheetID: t.String({ format: 'uuid' }),
    TimesheetLineID: t.String({ format: 'uuid' }),
  }),
  deleteTimesheetLineHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type TimesheetsModel = {
  [k in keyof typeof TimesheetsModel]: UnwrapSchema<(typeof TimesheetsModel)[k]>
}
