import { Type, type Static } from 'typebox'

export const RequestSchema = Type.Object(
  { ip: Type.Optional(Type.String({ format: 'ipv4' })) },
  { ref: 'Request' },
)

export type Request = Static<typeof RequestSchema>

export const ResponseSchema = Type.Object(
  {
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    country_code: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String({ format: 'ipv4' })),
    latitude: Type.Optional(Type.Number()),
    longitude: Type.Optional(Type.Number()),
    state: Type.Optional(Type.String()),
    timezone: Type.Optional(Type.String()),
    zip: Type.Optional(Type.String()),
  },
  { ref: 'Response' },
)

export type Response = Static<typeof ResponseSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-IPTWIST-TOKEN', type: 'apiKey' }
