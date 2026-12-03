import { t, type UnwrapSchema } from 'elysia'

export const CashFlowModel = {
  GetCashFlowQuery: t.Object({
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
  GetCashFlowConsolidatedQuery: t.Object({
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

export type CashFlowModel = {
  [k in keyof typeof CashFlowModel]: UnwrapSchema<(typeof CashFlowModel)[k]>
}
