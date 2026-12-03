import { Type, type Static } from 'typebox'

export const ErrorSchema = Type.Object({ error: Type.String() }, { ref: 'Error' })

export type Error = Static<typeof ErrorSchema>

export const ForecastSchema = Type.Object(
  { uv: Type.Number(), uv_time: Type.String() },
  { ref: 'forecast' },
)

export type Forecast = Static<typeof ForecastSchema>

export const ForecastResultSchema = Type.Array(ForecastSchema, {
  ref: 'forecastResult',
  uniqueItems: true,
})

export type ForecastResult = Static<typeof ForecastResultSchema>

export const ProtectionResultSchema = Type.Object(
  {
    ozone: Type.Number(),
    ozone_time: Type.String(),
    uv: Type.Number(),
    uv_max: Type.Number(),
    uv_max_time: Type.String(),
    uv_time: Type.String(),
  },
  { ref: 'protectionResult' },
)

export type ProtectionResult = Static<typeof ProtectionResultSchema>

export const UvIndexResultSchema = Type.Object(
  {
    from_time: Type.String(),
    from_uv: Type.Number(),
    to_time: Type.String(),
    to_uv: Type.Number(),
  },
  { ref: 'uvIndexResult' },
)

export type UvIndexResult = Static<typeof UvIndexResultSchema>
