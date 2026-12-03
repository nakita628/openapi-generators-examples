import { t, type UnwrapSchema } from 'elysia'

export const ReimbursementsModel = {
  getReimbursementsQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getReimbursementsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createReimbursementHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getReimbursementParams: t.Object({ ReimbursementID: t.String({ format: 'uuid' }) }),
  getReimbursementHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type ReimbursementsModel = {
  [k in keyof typeof ReimbursementsModel]: UnwrapSchema<(typeof ReimbursementsModel)[k]>
}
