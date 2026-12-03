import * as z from 'zod'

export const CapabilitiesSchema = z.object({ weather_status: z.object({ enabled: z.boolean() }) })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const ForecastSchema = z.object({
  time: z.string(),
  data: z.object({
    instant: z.object({
      details: z.object({
        air_pressure_at_sea_level: z.number(),
        air_temperature: z.number(),
        cloud_area_fraction: z.number(),
        relative_humidity: z.number(),
        wind_from_direction: z.number(),
        wind_speed: z.number(),
      }),
    }),
    next_12_hours: z.object({
      summary: z.object({ symbol_code: z.string() }),
      details: z.object({ precipitation_amount: z.number().exactOptional() }),
    }),
    next_1_hours: z.object({
      summary: z.object({ symbol_code: z.string() }),
      details: z.object({ precipitation_amount: z.number().exactOptional() }),
    }),
    next_6_hours: z.object({
      summary: z.object({ symbol_code: z.string() }),
      details: z.object({ precipitation_amount: z.number().exactOptional() }),
    }),
  }),
})

export type Forecast = z.infer<typeof ForecastSchema>

export const LocationSchema = z.object({
  lat: z.string().exactOptional(),
  lon: z.string().exactOptional(),
  address: z.string().nullable().exactOptional(),
})

export type Location = z.infer<typeof LocationSchema>

export const ModeSchema = z.object({
  mode: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type Mode = z.infer<typeof ModeSchema>

export const LocationWithModeSchema = z.intersection(LocationSchema, ModeSchema)

export type LocationWithMode = z.infer<typeof LocationWithModeSchema>

export const SuccessSchema = z.object({ success: z.boolean() })

export type Success = z.infer<typeof SuccessSchema>

export const LocationWithSuccessSchema = z.intersection(LocationSchema, SuccessSchema)

export type LocationWithSuccess = z.infer<typeof LocationWithSuccessSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
