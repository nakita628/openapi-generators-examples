import { Schema } from 'effect'

export const ErrorSchema = Schema.Struct({ error: Schema.String }).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ForecastSchema = Schema.Struct({ uv: Schema.Number, uv_time: Schema.String }).annotate(
  { identifier: 'forecast' },
)

export type Forecast = Schema.Schema.Type<typeof ForecastSchema>

export const ForecastResultSchema = Schema.Array(ForecastSchema)
  .check(Schema.isUnique())
  .annotate({ identifier: 'forecastResult' })

export type ForecastResult = Schema.Schema.Type<typeof ForecastResultSchema>

export const ProtectionResultSchema = Schema.Struct({
  ozone: Schema.Number,
  ozone_time: Schema.String,
  uv: Schema.Number,
  uv_max: Schema.Number,
  uv_max_time: Schema.String,
  uv_time: Schema.String,
}).annotate({ identifier: 'protectionResult' })

export type ProtectionResult = Schema.Schema.Type<typeof ProtectionResultSchema>

export const UvIndexResultSchema = Schema.Struct({
  from_time: Schema.String,
  from_uv: Schema.Number,
  to_time: Schema.String,
  to_uv: Schema.Number,
}).annotate({ identifier: 'uvIndexResult' })

export type UvIndexResult = Schema.Schema.Type<typeof UvIndexResultSchema>
