import { t, type UnwrapSchema } from 'elysia'

export const BondsModel = {
  GetBondsQuery: t.Object({
    symbol: t.Optional(t.String()),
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

export type BondsModel = { [k in keyof typeof BondsModel]: UnwrapSchema<(typeof BondsModel)[k]> }
