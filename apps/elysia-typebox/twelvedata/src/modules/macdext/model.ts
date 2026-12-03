import { t, type UnwrapSchema } from 'elysia'

export const MacdextModel = {
  GetTimeSeriesMacdExtQuery: t.Object({
    symbol: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    interval: t.UnionEnum(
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
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 30 })),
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
    timezone: t.Optional(t.String({ default: 'Exchange' })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    date: t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    prepost: t.Optional(t.Boolean({ default: false })),
    format: t.Optional(t.UnionEnum(['JSON', 'CSV'], { default: 'JSON' })),
    delimiter: t.Optional(t.String({ default: ';' })),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: -1 })),
    previous_close: t.Optional(t.Boolean({ default: false })),
    adjust: t.Optional(t.UnionEnum(['all', 'splits', 'dividends', 'none'], { default: 'splits' })),
    series_type: t.Optional(
      t.UnionEnum(['close', 'open', 'high', 'low', 'volume'], { default: 'open' }),
    ),
    fast_period: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 12 })),
    fast_ma_type: t.Optional(
      t.UnionEnum(['SMA', 'EMA', 'WMA', 'DEMA', 'TEMA', 'TRIMA', 'KAMA', 'MAMA', 'T3MA'], {
        default: 'SMA',
      }),
    ),
    slow_period: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 26 })),
    slow_ma_type: t.Optional(
      t.UnionEnum(['SMA', 'EMA', 'WMA', 'DEMA', 'TEMA', 'TRIMA', 'KAMA', 'MAMA', 'T3MA'], {
        default: 'SMA',
      }),
    ),
    signal_period: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, default: 9 }),
    ),
    signal_ma_type: t.Optional(
      t.UnionEnum(['SMA', 'EMA', 'WMA', 'DEMA', 'TEMA', 'TRIMA', 'KAMA', 'MAMA', 'T3MA'], {
        default: 'SMA',
      }),
    ),
    include_ohlc: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type MacdextModel = {
  [k in keyof typeof MacdextModel]: UnwrapSchema<(typeof MacdextModel)[k]>
}
