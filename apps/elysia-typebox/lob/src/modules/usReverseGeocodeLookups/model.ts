import { t, type UnwrapSchema } from 'elysia'

export const UsReverseGeocodeLookupsModel = {
  reverse_geocode_lookupQuery: t.Object({
    size: t.Optional(t.Integer({ minimum: 1, maximum: 50, example: 5, default: 5 })),
  }),
} as const

export type UsReverseGeocodeLookupsModel = {
  [k in keyof typeof UsReverseGeocodeLookupsModel]: UnwrapSchema<
    (typeof UsReverseGeocodeLookupsModel)[k]
  >
}
