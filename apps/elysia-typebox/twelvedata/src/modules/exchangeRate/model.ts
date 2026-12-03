import { t, type UnwrapSchema } from 'elysia'

export const ExchangeRateModel = {
  GetExchangeRateQuery: t.Object({
    symbol: t.String(),
    date: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['JSON', 'CSV'], { default: 'JSON' })),
    delimiter: t.Optional(t.String({ default: ';' })),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
    timezone: t.Optional(t.String()),
  }),
} as const

export type ExchangeRateModel = {
  [k in keyof typeof ExchangeRateModel]: UnwrapSchema<(typeof ExchangeRateModel)[k]>
}
