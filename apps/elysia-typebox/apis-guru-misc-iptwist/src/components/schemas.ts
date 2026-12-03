import { t } from 'elysia'

export const RequestSchema = t.Object({ ip: t.Optional(t.String({ format: 'ipv4' })) })

export const ResponseSchema = t.Object({
  city: t.Optional(t.String()),
  country: t.Optional(t.String()),
  country_code: t.Optional(t.String()),
  ip: t.Optional(t.String({ format: 'ipv4' })),
  latitude: t.Optional(t.Number({ format: 'float' })),
  longitude: t.Optional(t.Number({ format: 'float' })),
  state: t.Optional(t.String()),
  timezone: t.Optional(t.String()),
  zip: t.Optional(t.String()),
})
