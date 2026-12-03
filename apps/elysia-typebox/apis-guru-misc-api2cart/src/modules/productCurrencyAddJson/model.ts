import { t, type UnwrapSchema } from 'elysia'

export const ProductCurrencyAddJsonModel = {
  ProductCurrencyAddQuery: t.Object({
    iso3: t.String(),
    rate: t.Number(),
    name: t.Optional(t.String()),
    avail: t.Optional(t.Boolean({ default: true })),
    symbol_left: t.Optional(t.String()),
    symbol_right: t.Optional(t.String()),
    default: t.Optional(t.Boolean({ default: false })),
  }),
  ProductCurrencyAddResponse200: t.Object({
    result: t.Optional(t.Object({ currency_id: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductCurrencyAddJsonModel = {
  [k in keyof typeof ProductCurrencyAddJsonModel]: UnwrapSchema<
    (typeof ProductCurrencyAddJsonModel)[k]
  >
}
