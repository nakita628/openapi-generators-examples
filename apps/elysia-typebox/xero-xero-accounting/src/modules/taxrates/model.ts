import { t, type UnwrapSchema } from 'elysia'

export const TaxratesModel = {
  getTaxRatesQuery: t.Object({ where: t.Optional(t.String()), order: t.Optional(t.String()) }),
  getTaxRatesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createTaxRatesHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateTaxRateHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getTaxRateByTaxTypeParams: t.Object({ TaxType: t.String() }),
  getTaxRateByTaxTypeHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type TaxratesModel = {
  [k in keyof typeof TaxratesModel]: UnwrapSchema<(typeof TaxratesModel)[k]>
}
