import { t, type UnwrapSchema } from 'elysia'

export const SalesModel = {
  getSalesCountQuery: t.Object({
    api_key: t.Optional(t.String()),
    car_type: t.Optional(t.UnionEnum(['new', 'used'], { default: 'used' })),
    make: t.Optional(t.String()),
    mm: t.Optional(t.String()),
    ymm: t.Optional(t.String()),
    ymmt: t.Optional(t.String()),
    taxonomy_vin: t.Optional(t.String()),
    state: t.Optional(t.String()),
    city_state: t.Optional(t.String()),
    vin: t.Optional(t.String()),
    country: t.Optional(t.UnionEnum(['us', 'ca', 'US', 'CA'], { default: 'us' })),
  }),
} as const

export type SalesModel = { [k in keyof typeof SalesModel]: UnwrapSchema<(typeof SalesModel)[k]> }
