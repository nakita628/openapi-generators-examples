import { t, type UnwrapSchema } from 'elysia'

export const EdgarFilingsModel = {
  GetEdgarFilingsArchiveQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    form_type: t.Optional(t.String()),
    filled_from: t.Optional(t.String()),
    filled_to: t.Optional(t.String()),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
    page_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
  }),
} as const

export type EdgarFilingsModel = {
  [k in keyof typeof EdgarFilingsModel]: UnwrapSchema<(typeof EdgarFilingsModel)[k]>
}
