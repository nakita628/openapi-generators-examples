import { t, type UnwrapSchema } from 'elysia'

export const IncomeStatementModel = {
  GetIncomeStatementQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    period: t.Optional(t.UnionEnum(['annual', 'quarterly'], { default: 'annual' })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 6 })),
  }),
  GetIncomeStatementConsolidatedQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    period: t.Optional(t.UnionEnum(['annual', 'quarterly'], { default: 'annual' })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 6 })),
  }),
} as const

export type IncomeStatementModel = {
  [k in keyof typeof IncomeStatementModel]: UnwrapSchema<(typeof IncomeStatementModel)[k]>
}
