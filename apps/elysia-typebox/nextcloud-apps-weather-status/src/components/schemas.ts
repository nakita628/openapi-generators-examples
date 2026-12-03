import { t } from 'elysia'

export const CapabilitiesSchema = t.Object({ weather_status: t.Object({ enabled: t.Boolean() }) })

export const ForecastSchema = t.Object({
  time: t.String(),
  data: t.Object({
    instant: t.Object({
      details: t.Object({
        air_pressure_at_sea_level: t.Number(),
        air_temperature: t.Number(),
        cloud_area_fraction: t.Number(),
        relative_humidity: t.Number(),
        wind_from_direction: t.Number(),
        wind_speed: t.Number(),
      }),
    }),
    next_12_hours: t.Object({
      summary: t.Object({ symbol_code: t.String() }),
      details: t.Object({ precipitation_amount: t.Optional(t.Number()) }),
    }),
    next_1_hours: t.Object({
      summary: t.Object({ symbol_code: t.String() }),
      details: t.Object({ precipitation_amount: t.Optional(t.Number()) }),
    }),
    next_6_hours: t.Object({
      summary: t.Object({ symbol_code: t.String() }),
      details: t.Object({ precipitation_amount: t.Optional(t.Number()) }),
    }),
  }),
})

export const LocationSchema = t.Object({
  lat: t.Optional(t.String()),
  lon: t.Optional(t.String()),
  address: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ModeSchema = t.Object({
  mode: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const LocationWithModeSchema = t.Intersect([LocationSchema, ModeSchema])

export const SuccessSchema = t.Object({ success: t.Boolean() })

export const LocationWithSuccessSchema = t.Intersect([LocationSchema, SuccessSchema])

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})
