import { t, type UnwrapSchema } from 'elysia'

export const MoneyMarketFundsModel = {
  GetMoneyMarketFundsListQuery: t.Object({
    symbol: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['json', 'csv'], { default: 'json' })),
    delimiter: t.Optional(t.String({ default: ';' })),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 100 })),
  }),
  GetMoneyMarketFundsWorldQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
  }),
} as const

export type MoneyMarketFundsModel = {
  [k in keyof typeof MoneyMarketFundsModel]: UnwrapSchema<(typeof MoneyMarketFundsModel)[k]>
}
