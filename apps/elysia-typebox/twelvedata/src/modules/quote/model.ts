import { t, type UnwrapSchema } from 'elysia'

export const QuoteModel = {
  GetQuoteQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    interval: t.Optional(
      t.UnionEnum(
        [
          '1min',
          '5min',
          '15min',
          '30min',
          '45min',
          '1h',
          '2h',
          '4h',
          '8h',
          '1day',
          '1week',
          '1month',
        ],
        { default: undefined },
      ),
    ),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    volume_time_period: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, default: 9 }),
    ),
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
    format: t.Optional(t.UnionEnum(['JSON', 'CSV'], { default: 'JSON' })),
    delimiter: t.Optional(t.String({ default: ';' })),
    prepost: t.Optional(t.Boolean({ default: false })),
    eod: t.Optional(t.Boolean({ default: false })),
    rolling_period: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, default: 24 }),
    ),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 5 })),
    timezone: t.Optional(t.String({ default: 'Exchange' })),
  }),
} as const

export type QuoteModel = { [k in keyof typeof QuoteModel]: UnwrapSchema<(typeof QuoteModel)[k]> }
