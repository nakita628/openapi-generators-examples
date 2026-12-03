import { Effect, Schema, SchemaTransformation } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  weather_status: Schema.Struct({ enabled: Schema.Boolean }),
}).annotate({ identifier: 'Capabilities' })

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const ForecastSchema = Schema.Struct({
  time: Schema.String,
  data: Schema.Struct({
    instant: Schema.Struct({
      details: Schema.Struct({
        air_pressure_at_sea_level: Schema.Number,
        air_temperature: Schema.Number,
        cloud_area_fraction: Schema.Number,
        relative_humidity: Schema.Number,
        wind_from_direction: Schema.Number,
        wind_speed: Schema.Number,
      }),
    }),
    next_12_hours: Schema.Struct({
      summary: Schema.Struct({ symbol_code: Schema.String }),
      details: Schema.Struct({ precipitation_amount: Schema.optionalKey(Schema.Number) }),
    }),
    next_1_hours: Schema.Struct({
      summary: Schema.Struct({ symbol_code: Schema.String }),
      details: Schema.Struct({ precipitation_amount: Schema.optionalKey(Schema.Number) }),
    }),
    next_6_hours: Schema.Struct({
      summary: Schema.Struct({ symbol_code: Schema.String }),
      details: Schema.Struct({ precipitation_amount: Schema.optionalKey(Schema.Number) }),
    }),
  }),
}).annotate({ identifier: 'Forecast' })

export type Forecast = Schema.Schema.Type<typeof ForecastSchema>

export const LocationSchema = Schema.Struct({
  lat: Schema.optionalKey(Schema.String),
  lon: Schema.optionalKey(Schema.String),
  address: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'Location' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ModeSchema = Schema.Struct({
  mode: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
}).annotate({ identifier: 'Mode' })

export type Mode = Schema.Schema.Type<typeof ModeSchema>

export const LocationWithModeSchema = (() => {
  const M0 = LocationSchema
  const M1 = ModeSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'LocationWithMode' })

export type LocationWithMode = Schema.Schema.Type<typeof LocationWithModeSchema>

export const SuccessSchema = Schema.Struct({ success: Schema.Boolean }).annotate({
  identifier: 'Success',
})

export type Success = Schema.Schema.Type<typeof SuccessSchema>

export const LocationWithSuccessSchema = (() => {
  const M0 = LocationSchema
  const M1 = SuccessSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'LocationWithSuccess' })

export type LocationWithSuccess = Schema.Schema.Type<typeof LocationWithSuccessSchema>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OCSMeta' })

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
