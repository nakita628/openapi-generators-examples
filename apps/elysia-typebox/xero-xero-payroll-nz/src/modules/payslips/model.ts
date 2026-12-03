import { t, type UnwrapSchema } from 'elysia'

export const PayslipsModel = {
  getPaySlipsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PayRunID: t.String({ format: 'uuid' }),
  }),
  getPaySlipsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getPaySlipParams: t.Object({ PaySlipID: t.String({ format: 'uuid' }) }),
  getPaySlipHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updatePaySlipLineItemsParams: t.Object({ PaySlipID: t.String({ format: 'uuid' }) }),
  updatePaySlipLineItemsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type PayslipsModel = {
  [k in keyof typeof PayslipsModel]: UnwrapSchema<(typeof PayslipsModel)[k]>
}
