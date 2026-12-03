import { t, type UnwrapSchema } from 'elysia'

export const EarliestTimestampModel = {
  GetEarliestTimestampQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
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
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    timezone: t.Optional(t.String({ default: 'Exchange' })),
  }),
} as const

export type EarliestTimestampModel = {
  [k in keyof typeof EarliestTimestampModel]: UnwrapSchema<(typeof EarliestTimestampModel)[k]>
}
