import { t, type UnwrapSchema } from 'elysia'

export const EarningsratesModel = {
  getEarningsRatesQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getEarningsRatesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createEarningsRateHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getEarningsRateParams: t.Object({ EarningsRateID: t.String({ format: 'uuid' }) }),
  getEarningsRateHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type EarningsratesModel = {
  [k in keyof typeof EarningsratesModel]: UnwrapSchema<(typeof EarningsratesModel)[k]>
}
