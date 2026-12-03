import { t, type UnwrapSchema } from 'elysia'

export const CryptocurrenciesModel = {
  GetCryptocurrenciesQuery: t.Object({
    symbol: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    currency_base: t.Optional(t.String()),
    currency_quote: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['JSON', 'CSV'], { default: 'JSON' })),
    delimiter: t.Optional(t.String({ default: ';' })),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
} as const

export type CryptocurrenciesModel = {
  [k in keyof typeof CryptocurrenciesModel]: UnwrapSchema<(typeof CryptocurrenciesModel)[k]>
}
