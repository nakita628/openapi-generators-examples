import { t, type UnwrapSchema } from 'elysia'

export const GeocodeModel = {
  getGeocodeQuery: t.Object({
    q: t.Optional(t.String()),
    locale: t.Optional(t.String({ default: 'en' })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
    reverse: t.Optional(t.Boolean({ default: false })),
    debug: t.Optional(t.Boolean({ default: false })),
    point: t.Optional(t.String()),
    provider: t.Optional(t.String({ default: 'default' })),
  }),
} as const

export type GeocodeModel = {
  [k in keyof typeof GeocodeModel]: UnwrapSchema<(typeof GeocodeModel)[k]>
}
