import { Type, type Static } from 'typebox'

export const CarrierSchema = Type.Object(
  {
    country: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    network_code: Type.Optional(Type.String()),
    network_type: Type.Optional(
      Type.Union([
        Type.Literal('fixed_line'),
        Type.Literal('fixed_line_or_mobile'),
        Type.Literal('mobile'),
        Type.Literal('pager'),
        Type.Literal('personal_number'),
        Type.Literal('premium_rate'),
        Type.Literal('shared_cost'),
        Type.Literal('toll_free'),
        Type.Literal('uan'),
        Type.Literal('unknown'),
        Type.Literal('voicemail'),
        Type.Literal('voip'),
      ]),
    ),
  },
  { ref: 'Carrier' },
)

export type Carrier = Static<typeof CarrierSchema>

export const MnpSchema = Type.Object(
  {
    country: Type.Optional(Type.String()),
    international_formatted: Type.Optional(Type.String()),
    isPorted: Type.Optional(Type.Boolean()),
    mccmnc: Type.Optional(Type.String()),
    national_format: Type.Optional(Type.String()),
    network: Type.Optional(Type.String()),
    number: Type.Optional(Type.String()),
  },
  { ref: 'Mnp' },
)

export type Mnp = Static<typeof MnpSchema>

export const RoamingSchema = Type.Object(
  {
    roaming_country_code: Type.Optional(Type.String()),
    roaming_network_code: Type.Optional(Type.String()),
    roaming_network_name: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([Type.Literal('unknown'), Type.Literal('roaming'), Type.Literal('not_roaming')]),
    ),
  },
  { ref: 'Roaming' },
)

export type Roaming = Static<typeof RoamingSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
