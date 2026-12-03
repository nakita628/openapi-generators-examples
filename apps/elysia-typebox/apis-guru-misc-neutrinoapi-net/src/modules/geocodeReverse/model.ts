import { t, type UnwrapSchema } from 'elysia'

export const GeocodeReverseModel = {
  GeocodeReverseQuery: t.Object({
    latitude: t.String(),
    longitude: t.String(),
    'language-code': t.Optional(t.String({ default: 'en' })),
    zoom: t.Optional(t.String({ default: 'address' })),
  }),
} as const

export type GeocodeReverseModel = {
  [k in keyof typeof GeocodeReverseModel]: UnwrapSchema<(typeof GeocodeReverseModel)[k]>
}
