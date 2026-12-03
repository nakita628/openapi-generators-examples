import { t, type UnwrapSchema } from 'elysia'

export const AnalystRatingsModel = {
  GetAnalystRatingsLightQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    rating_change: t.Optional(
      t.UnionEnum(['Maintains', 'Upgrade', 'Downgrade', 'Initiates', 'Reiterates'], {
        default: undefined,
      }),
    ),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 30 })),
    country: t.Optional(t.String()),
  }),
  GetAnalystRatingsUsEquitiesQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    rating_change: t.Optional(
      t.UnionEnum(['Maintains', 'Upgrade', 'Downgrade', 'Initiates', 'Reiterates'], {
        default: undefined,
      }),
    ),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 30 })),
  }),
} as const

export type AnalystRatingsModel = {
  [k in keyof typeof AnalystRatingsModel]: UnwrapSchema<(typeof AnalystRatingsModel)[k]>
}
