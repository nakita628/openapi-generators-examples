import { t, type UnwrapSchema } from 'elysia'

export const StatsModel = {
  getDailyStatsQuery: t.Object({
    api_key: t.Optional(t.String()),
    country: t.Optional(t.UnionEnum(['us', 'ca'], { default: 'us' })),
    car_type: t.Optional(t.UnionEnum(['new', 'used'], { default: 'used' })),
    ymm: t.Optional(t.String()),
    ymmt: t.Optional(t.String()),
    taxonomy_vin: t.Optional(t.String()),
    vin: t.Optional(t.String()),
    state: t.Optional(t.String()),
    city_state: t.Optional(t.String()),
  }),
} as const

export type StatsModel = { [k in keyof typeof StatsModel]: UnwrapSchema<(typeof StatsModel)[k]> }
