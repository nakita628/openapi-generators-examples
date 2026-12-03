import { Type, type Static } from 'typebox'

export const CapabilitiesSchema = Type.Object(
  { weather_status: Type.Object({ enabled: Type.Boolean() }) },
  { ref: 'Capabilities' },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const ForecastSchema = Type.Object(
  {
    time: Type.String(),
    data: Type.Object({
      instant: Type.Object({
        details: Type.Object({
          air_pressure_at_sea_level: Type.Number(),
          air_temperature: Type.Number(),
          cloud_area_fraction: Type.Number(),
          relative_humidity: Type.Number(),
          wind_from_direction: Type.Number(),
          wind_speed: Type.Number(),
        }),
      }),
      next_12_hours: Type.Object({
        summary: Type.Object({ symbol_code: Type.String() }),
        details: Type.Object({ precipitation_amount: Type.Optional(Type.Number()) }),
      }),
      next_1_hours: Type.Object({
        summary: Type.Object({ symbol_code: Type.String() }),
        details: Type.Object({ precipitation_amount: Type.Optional(Type.Number()) }),
      }),
      next_6_hours: Type.Object({
        summary: Type.Object({ symbol_code: Type.String() }),
        details: Type.Object({ precipitation_amount: Type.Optional(Type.Number()) }),
      }),
    }),
  },
  { ref: 'Forecast' },
)

export type Forecast = Static<typeof ForecastSchema>

export const LocationSchema = Type.Object(
  {
    lat: Type.Optional(Type.String()),
    lon: Type.Optional(Type.String()),
    address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Location' },
)

export type Location = Static<typeof LocationSchema>

export const ModeSchema = Type.Object({ mode: Type.Integer() }, { ref: 'Mode' })

export type Mode = Static<typeof ModeSchema>

export const LocationWithModeSchema = Type.Intersect([LocationSchema, ModeSchema], {
  ref: 'LocationWithMode',
})

export type LocationWithMode = Static<typeof LocationWithModeSchema>

export const SuccessSchema = Type.Object({ success: Type.Boolean() }, { ref: 'Success' })

export type Success = Static<typeof SuccessSchema>

export const LocationWithSuccessSchema = Type.Intersect([LocationSchema, SuccessSchema], {
  ref: 'LocationWithSuccess',
})

export type LocationWithSuccess = Static<typeof LocationWithSuccessSchema>

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
