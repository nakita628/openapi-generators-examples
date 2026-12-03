import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ContinentSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['code', 'name'].includes(key))),
)

export type Continent = Schema.Schema.Type<typeof ContinentSchema>

export const CountrySchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['code', 'name'].includes(key))),
)

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const IspSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
    name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type Isp = Schema.Schema.Type<typeof IspSchema>

export const SubdivisionSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['code', 'name'].includes(key))),
)

export type Subdivision = Schema.Schema.Type<typeof SubdivisionSchema>

export const LocationSchema = Schema.StructWithRest(
  Schema.Struct({
    accuracyRadius: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
    ),
    cityName: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    continent: Schema.optionalKey(ContinentSchema),
    country: Schema.optionalKey(CountrySchema),
    latitude: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ readOnly: true }),
    ),
    longitude: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ readOnly: true }),
    ),
    postalCode: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    subdivisions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(SubdivisionSchema)).annotate({ readOnly: true }),
    ),
    timezone: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accuracyRadius',
        'cityName',
        'continent',
        'country',
        'latitude',
        'longitude',
        'postalCode',
        'subdivisions',
        'timezone',
      ].includes(key),
    ),
  ),
)

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const TimingsSchema = Schema.StructWithRest(
  Schema.Struct({
    connectTime: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ readOnly: true }),
    ),
    firstByteTime: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ readOnly: true }),
    ),
    responseTime: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['connectTime', 'firstByteTime', 'responseTime'].includes(key),
    ),
  ),
)

export type Timings = Schema.Schema.Type<typeof TimingsSchema>

export const ProxySchema = Schema.StructWithRest(
  Schema.Struct({
    accessType: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    address: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    isSsl: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    isp: Schema.optionalKey(IspSchema),
    lastTested: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    location: Schema.optionalKey(LocationSchema),
    port: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
    protocol: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    timings: Schema.optionalKey(TimingsSchema),
    uptime: Schema.optionalKey(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'accessType',
        'address',
        'isSsl',
        'isp',
        'lastTested',
        'location',
        'port',
        'protocol',
        'timings',
        'uptime',
      ].includes(key),
    ),
  ),
)

export type Proxy = Schema.Schema.Type<typeof ProxySchema>

export const getProxyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Token: Schema.optionalKey(Schema.String),
      Address: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(Schema.String),
      Protocol: Schema.optionalKey(Schema.String),
      AccessType: Schema.optionalKey(Schema.String),
      ResponseTime: Schema.optionalKey(Schema.String),
      IsSsl: Schema.optionalKey(Schema.String),
      Uptime: Schema.optionalKey(Schema.String),
      Country: Schema.optionalKey(Schema.String),
      Continent: Schema.optionalKey(Schema.String),
      Timezone: Schema.optionalKey(Schema.String),
      LastTested: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      correlation_id: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('d85ab6a3-51a9-4359-b9d3-41f5dffb366e')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProxySchema),
})
