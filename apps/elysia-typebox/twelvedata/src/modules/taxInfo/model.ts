import { t, type UnwrapSchema } from 'elysia'

export const TaxInfoModel = {
  GetTaxInfoQuery: t.Object({
    symbol: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
  }),
} as const

export type TaxInfoModel = {
  [k in keyof typeof TaxInfoModel]: UnwrapSchema<(typeof TaxInfoModel)[k]>
}
