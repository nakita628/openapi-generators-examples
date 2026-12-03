import { defineHandler } from 'hono/factory'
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

export const putOcsV2PhpAppsWeatherStatusApiV1ModeHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    mode: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'New mode' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: SuccessSchema }) }),
})

export const putOcsV2PhpAppsWeatherStatusApiV1UsePersonalHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }),
})

export const getOcsV2PhpAppsWeatherStatusApiV1LocationHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: LocationWithModeSchema }) }),
})

export const putOcsV2PhpAppsWeatherStatusApiV1LocationHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    address: z
      .string()
      .nullable()
      .meta({ description: 'Any approximative or exact address' })
      .exactOptional(),
    lat: z
      .number()
      .nullable()
      .meta({ description: 'Latitude in decimal degree format' })
      .exactOptional(),
    lon: z
      .number()
      .nullable()
      .meta({ description: 'Longitude in decimal degree format' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: LocationWithSuccessSchema }) }),
})

export const getOcsV2PhpAppsWeatherStatusApiV1ForecastHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.xor([z.array(ForecastSchema), z.object({ error: z.string() })]),
    }),
  }),
})

export const getOcsV2PhpAppsWeatherStatusApiV1FavoritesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }),
})

export const putOcsV2PhpAppsWeatherStatusApiV1FavoritesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ favorites: z.array(z.string()).meta({ description: 'Favorite addresses' }) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: SuccessSchema }) }),
})
