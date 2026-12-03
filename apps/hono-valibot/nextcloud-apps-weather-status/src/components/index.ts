import * as v from 'valibot'

export const CapabilitiesSchema = v.object({ weather_status: v.object({ enabled: v.boolean() }) })

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const ForecastSchema = v.object({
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
})

export type Forecast = v.InferOutput<typeof ForecastSchema>

export const LocationSchema = v.partial(
  v.object({ lat: v.string(), lon: v.string(), address: v.nullable(v.string()) }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ModeSchema = v.object({
  mode: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type Mode = v.InferOutput<typeof ModeSchema>

export const LocationWithModeSchema = v.intersect([LocationSchema, ModeSchema])

export type LocationWithMode = v.InferOutput<typeof LocationWithModeSchema>

export const SuccessSchema = v.object({ success: v.boolean() })

export type Success = v.InferOutput<typeof SuccessSchema>

export const LocationWithSuccessSchema = v.intersect([LocationSchema, SuccessSchema])

export type LocationWithSuccess = v.InferOutput<typeof LocationWithSuccessSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
