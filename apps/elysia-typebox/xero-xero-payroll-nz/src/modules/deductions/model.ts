import { t, type UnwrapSchema } from 'elysia'

export const DeductionsModel = {
  getDeductionsQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getDeductionsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createDeductionHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getDeductionParams: t.Object({ deductionId: t.String({ format: 'uuid' }) }),
  getDeductionHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type DeductionsModel = {
  [k in keyof typeof DeductionsModel]: UnwrapSchema<(typeof DeductionsModel)[k]>
}
