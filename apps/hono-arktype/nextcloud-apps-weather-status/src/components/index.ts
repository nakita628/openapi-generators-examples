import { type } from 'arktype'

export const CapabilitiesSchema = type({ weather_status: type({ enabled: 'boolean' }) })

export type Capabilities = typeof CapabilitiesSchema.infer

export const ForecastSchema = type({
  time: 'string',
  data: type({
    instant: type({
      details: type({
        air_pressure_at_sea_level: 'number',
        air_temperature: 'number',
        cloud_area_fraction: 'number',
        relative_humidity: 'number',
        wind_from_direction: 'number',
        wind_speed: 'number',
      }),
    }),
    next_12_hours: type({
      summary: type({ symbol_code: 'string' }),
      details: type({ 'precipitation_amount?': 'number' }),
    }),
    next_1_hours: type({
      summary: type({ symbol_code: 'string' }),
      details: type({ 'precipitation_amount?': 'number' }),
    }),
    next_6_hours: type({
      summary: type({ symbol_code: 'string' }),
      details: type({ 'precipitation_amount?': 'number' }),
    }),
  }),
})

export type Forecast = typeof ForecastSchema.infer

export const LocationSchema = type({
  'lat?': 'string',
  'lon?': 'string',
  'address?': 'string | null',
})

export type Location = typeof LocationSchema.infer

export const ModeSchema = type({
  mode: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Mode = typeof ModeSchema.infer

export const LocationWithModeSchema = type(LocationSchema).and(ModeSchema)

export type LocationWithMode = typeof LocationWithModeSchema.infer

export const SuccessSchema = type({ success: 'boolean' })

export type Success = typeof SuccessSchema.infer

export const LocationWithSuccessSchema = type(LocationSchema).and(SuccessSchema)

export type LocationWithSuccess = typeof LocationWithSuccessSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMeta = typeof OCSMetaSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
