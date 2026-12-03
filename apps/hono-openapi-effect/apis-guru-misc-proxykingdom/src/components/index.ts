import { Schema } from 'effect'

export const ContinentSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['code', 'name'].includes(key))),
  )
  .annotate({ identifier: 'Continent' })

export type Continent = Schema.Schema.Type<typeof ContinentSchema>

export const CountrySchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['code', 'name'].includes(key))),
  )
  .annotate({ identifier: 'Country' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const IspSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
    name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ identifier: 'Isp' })

export type Isp = Schema.Schema.Type<typeof IspSchema>

export const SubdivisionSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['code', 'name'].includes(key))),
  )
  .annotate({ identifier: 'Subdivision' })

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
)
  .check(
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
  .annotate({ identifier: 'Location' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['connectTime', 'firstByteTime', 'responseTime'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'Timings' })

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
)
  .check(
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
  .annotate({ identifier: 'Proxy' })

export type Proxy = Schema.Schema.Type<typeof ProxySchema>
