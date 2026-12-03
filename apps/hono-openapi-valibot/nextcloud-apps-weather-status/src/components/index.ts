import * as v from 'valibot'

export const CapabilitiesSchema = v.pipe(
  v.object({ weather_status: v.object({ enabled: v.boolean() }) }),
  v.metadata({ ref: 'Capabilities' }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const ForecastSchema = v.pipe(
  v.object({
    time: v.string(),
    data: v.object({
      instant: v.object({
        details: v.object({
          air_pressure_at_sea_level: v.number(),
          air_temperature: v.number(),
          cloud_area_fraction: v.number(),
          relative_humidity: v.number(),
          wind_from_direction: v.number(),
          wind_speed: v.number(),
        }),
      }),
      next_12_hours: v.object({
        summary: v.object({ symbol_code: v.string() }),
        details: v.partial(v.object({ precipitation_amount: v.number() })),
      }),
      next_1_hours: v.object({
        summary: v.object({ symbol_code: v.string() }),
        details: v.partial(v.object({ precipitation_amount: v.number() })),
      }),
      next_6_hours: v.object({
        summary: v.object({ symbol_code: v.string() }),
        details: v.partial(v.object({ precipitation_amount: v.number() })),
      }),
    }),
  }),
  v.metadata({ ref: 'Forecast' }),
)

export type Forecast = v.InferOutput<typeof ForecastSchema>

export const LocationSchema = v.pipe(
  v.partial(v.object({ lat: v.string(), lon: v.string(), address: v.nullable(v.string()) })),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ModeSchema = v.pipe(
  v.object({
    mode: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.metadata({ ref: 'Mode' }),
)

export type Mode = v.InferOutput<typeof ModeSchema>

export const LocationWithModeSchema = v.pipe(
  v.intersect([LocationSchema, ModeSchema]),
  v.metadata({ ref: 'LocationWithMode' }),
)

export type LocationWithMode = v.InferOutput<typeof LocationWithModeSchema>

export const SuccessSchema = v.pipe(
  v.object({ success: v.boolean() }),
  v.metadata({ ref: 'Success' }),
)

export type Success = v.InferOutput<typeof SuccessSchema>

export const LocationWithSuccessSchema = v.pipe(
  v.intersect([LocationSchema, SuccessSchema]),
  v.metadata({ ref: 'LocationWithSuccess' }),
)

export type LocationWithSuccess = v.InferOutput<typeof LocationWithSuccessSchema>

export const OCSMetaSchema = v.pipe(
  v.object({
    status: v.string(),
    statuscode: v.pipe(v.number(), v.integer()),
    message: v.optional(v.string()),
    totalitems: v.optional(v.string()),
    itemsperpage: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OCSMeta' }),
)

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
