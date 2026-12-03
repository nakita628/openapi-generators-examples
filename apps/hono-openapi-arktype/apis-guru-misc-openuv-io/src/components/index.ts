import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorSchema = type({ error: 'string' }).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const ForecastSchema = type({ uv: 'number', uv_time: 'string' }).configure({
  ref: 'forecast',
})

export type Forecast = typeof ForecastSchema.infer

export const ForecastResultSchema = type(ForecastSchema)
  .array()
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
  .configure({ ref: 'forecastResult' })

export type ForecastResult = typeof ForecastResultSchema.infer

export const ProtectionResultSchema = type({
  ozone: 'number',
  ozone_time: 'string',
  uv: 'number',
  uv_max: 'number',
  uv_max_time: 'string',
  uv_time: 'string',
}).configure({ ref: 'protectionResult' })

export type ProtectionResult = typeof ProtectionResultSchema.infer

export const UvIndexResultSchema = type({
  from_time: 'string',
  from_uv: 'number',
  to_time: 'string',
  to_uv: 'number',
}).configure({ ref: 'uvIndexResult' })

export type UvIndexResult = typeof UvIndexResultSchema.infer
