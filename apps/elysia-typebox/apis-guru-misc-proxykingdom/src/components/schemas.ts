import { t } from 'elysia'

export const ContinentSchema = t.Object(
  {
    code: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    name: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const CountrySchema = t.Object(
  {
    code: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    name: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const IspSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    name: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const SubdivisionSchema = t.Object(
  {
    code: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    name: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const LocationSchema = t.Object(
  {
    accuracyRadius: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    cityName: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    continent: t.Optional(ContinentSchema),
    country: t.Optional(CountrySchema),
    latitude: t.ReadonlyOptional(t.Number({ format: 'float', readOnly: true })),
    longitude: t.ReadonlyOptional(t.Number({ format: 'float', readOnly: true })),
    postalCode: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    subdivisions: t.ReadonlyOptional(
      t.Union([t.Array(SubdivisionSchema, { readOnly: true }), t.Null()]),
    ),
    timezone: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const TimingsSchema = t.Object(
  {
    connectTime: t.ReadonlyOptional(t.Number({ format: 'float', readOnly: true })),
    firstByteTime: t.ReadonlyOptional(t.Number({ format: 'float', readOnly: true })),
    responseTime: t.ReadonlyOptional(t.Number({ format: 'float', readOnly: true })),
  },
  { additionalProperties: false },
)

export const ProxySchema = t.Object(
  {
    accessType: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    address: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    isSsl: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    isp: t.Optional(IspSchema),
    lastTested: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    location: t.Optional(LocationSchema),
    port: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    protocol: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    timings: t.Optional(TimingsSchema),
    uptime: t.ReadonlyOptional(t.Number({ format: 'float', readOnly: true })),
  },
  { additionalProperties: false },
)
