import { t, type UnwrapSchema } from 'elysia'

export const LeavetypesModel = {
  getLeaveTypesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ActiveOnly: t.Optional(t.Boolean()),
  }),
  getLeaveTypesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createLeaveTypeHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getLeaveTypeParams: t.Object({ LeaveTypeID: t.String({ format: 'uuid' }) }),
  getLeaveTypeHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type LeavetypesModel = {
  [k in keyof typeof LeavetypesModel]: UnwrapSchema<(typeof LeavetypesModel)[k]>
}
