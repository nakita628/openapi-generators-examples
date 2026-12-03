import { t, type UnwrapSchema } from 'elysia'

export const DividendsModel = {
  GetDividendsQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    range: t.Optional(
      t.UnionEnum(['last', 'next', '1m', '3m', '6m', 'ytd', '1y', '2y', '5y', 'full'], {
        default: 'last',
      }),
    ),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    adjust: t.Optional(t.Boolean({ default: true })),
  }),
} as const

export type DividendsModel = {
  [k in keyof typeof DividendsModel]: UnwrapSchema<(typeof DividendsModel)[k]>
}
