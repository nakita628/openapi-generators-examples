import { t, type UnwrapSchema } from 'elysia'

export const EarningsModel = {
  GetEarningsQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    type: t.Optional(
      t.UnionEnum(
        [
          'American Depositary Receipt',
          'Bond',
          'Bond Fund',
          'Closed-end Fund',
          'Common Stock',
          'Depositary Receipt',
          'Digital Currency',
          'ETF',
          'Exchange-Traded Note',
          'Global Depositary Receipt',
          'Limited Partnership',
          'Mutual Fund',
          'Physical Currency',
          'Preferred Stock',
          'REIT',
          'Right',
          'Structured Product',
          'Trust',
          'Unit',
          'Warrant',
        ],
        { default: undefined },
      ),
    ),
    period: t.Optional(t.UnionEnum(['latest', 'next'], { default: undefined })),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
    format: t.Optional(t.UnionEnum(['JSON', 'CSV'], { default: 'JSON' })),
    delimiter: t.Optional(t.String({ default: ';' })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 2 })),
  }),
} as const

export type EarningsModel = {
  [k in keyof typeof EarningsModel]: UnwrapSchema<(typeof EarningsModel)[k]>
}
