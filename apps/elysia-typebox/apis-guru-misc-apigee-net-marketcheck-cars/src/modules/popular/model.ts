import { t, type UnwrapSchema } from 'elysia'

export const PopularModel = {
  getPopularCarsQuery: t.Object({
    api_key: t.Optional(t.String()),
    state: t.Optional(t.String()),
    city_state: t.Optional(t.String()),
    car_type: t.UnionEnum(['new', 'used'], { default: undefined }),
    country: t.Optional(t.UnionEnum(['us', 'ca', 'US', 'CA'], { default: 'us' })),
  }),
} as const

export type PopularModel = {
  [k in keyof typeof PopularModel]: UnwrapSchema<(typeof PopularModel)[k]>
}
