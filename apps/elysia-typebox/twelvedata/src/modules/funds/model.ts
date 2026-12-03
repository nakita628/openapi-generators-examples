import { t, type UnwrapSchema } from 'elysia'

export const FundsModel = {
  GetFundsQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    cik: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['JSON', 'CSV'], { default: 'JSON' })),
    delimiter: t.Optional(t.String({ default: ';' })),
    show_plan: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
} as const

export type FundsModel = { [k in keyof typeof FundsModel]: UnwrapSchema<(typeof FundsModel)[k]> }
