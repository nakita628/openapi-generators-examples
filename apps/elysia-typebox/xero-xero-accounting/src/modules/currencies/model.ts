import { t, type UnwrapSchema } from 'elysia'

export const CurrenciesModel = {
  getCurrenciesQuery: t.Object({ where: t.Optional(t.String()), order: t.Optional(t.String()) }),
  getCurrenciesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createCurrencyHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type CurrenciesModel = {
  [k in keyof typeof CurrenciesModel]: UnwrapSchema<(typeof CurrenciesModel)[k]>
}
