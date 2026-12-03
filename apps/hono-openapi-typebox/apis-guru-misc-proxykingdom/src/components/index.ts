import { Type, type Static } from 'typebox'

export const ContinentSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'Continent', additionalProperties: false },
)

export type Continent = Static<typeof ContinentSchema>

export const CountrySchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'Country', additionalProperties: false },
)

export type Country = Static<typeof CountrySchema>

export const IspSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ readOnly: true })),
    name: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'Isp', additionalProperties: false },
)

export type Isp = Static<typeof IspSchema>

export const SubdivisionSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'Subdivision', additionalProperties: false },
)

export type Subdivision = Static<typeof SubdivisionSchema>

export const LocationSchema = Type.Object(
  {
    accuracyRadius: Type.Optional(Type.Integer({ readOnly: true })),
    cityName: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    continent: Type.Optional(ContinentSchema),
    country: Type.Optional(CountrySchema),
    latitude: Type.Optional(Type.Number({ readOnly: true })),
    longitude: Type.Optional(Type.Number({ readOnly: true })),
    postalCode: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    subdivisions: Type.Optional(
      Type.Union([Type.Array(SubdivisionSchema, { readOnly: true }), Type.Null()]),
    ),
    timezone: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'Location', additionalProperties: false },
)

export type Location = Static<typeof LocationSchema>

export const TimingsSchema = Type.Object(
  {
    connectTime: Type.Optional(Type.Number({ readOnly: true })),
    firstByteTime: Type.Optional(Type.Number({ readOnly: true })),
    responseTime: Type.Optional(Type.Number({ readOnly: true })),
  },
  { ref: 'Timings', additionalProperties: false },
)

export type Timings = Static<typeof TimingsSchema>

export const ProxySchema = Type.Object(
  {
    accessType: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    address: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    isSsl: Type.Optional(Type.Boolean({ readOnly: true })),
    isp: Type.Optional(IspSchema),
    lastTested: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    location: Type.Optional(LocationSchema),
    port: Type.Optional(Type.Integer({ readOnly: true })),
    protocol: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    timings: Type.Optional(TimingsSchema),
    uptime: Type.Optional(Type.Number({ readOnly: true })),
  },
  { ref: 'Proxy', additionalProperties: false },
)

export type Proxy = Static<typeof ProxySchema>
