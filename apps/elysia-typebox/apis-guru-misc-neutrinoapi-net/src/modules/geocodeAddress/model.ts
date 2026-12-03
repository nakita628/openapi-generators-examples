import { t, type UnwrapSchema } from 'elysia'

export const GeocodeAddressModel = {
  GeocodeAddressQuery: t.Object({
    address: t.Optional(t.String()),
    'house-number': t.Optional(t.String()),
    street: t.Optional(t.String()),
    city: t.Optional(t.String()),
    county: t.Optional(t.String()),
    state: t.Optional(t.String()),
    'postal-code': t.Optional(t.String()),
    'country-code': t.Optional(t.String()),
    'language-code': t.Optional(t.String({ default: 'en' })),
    'fuzzy-search': t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type GeocodeAddressModel = {
  [k in keyof typeof GeocodeAddressModel]: UnwrapSchema<(typeof GeocodeAddressModel)[k]>
}
