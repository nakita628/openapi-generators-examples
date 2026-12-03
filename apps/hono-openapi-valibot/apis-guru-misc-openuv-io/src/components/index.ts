import * as v from 'valibot'

export const ErrorSchema = v.pipe(v.object({ error: v.string() }), v.metadata({ ref: 'Error' }))

export type Error = v.InferOutput<typeof ErrorSchema>

export const ForecastSchema = v.pipe(
  v.object({ uv: v.number(), uv_time: v.string() }),
  v.metadata({ ref: 'forecast' }),
)

export type Forecast = v.InferOutput<typeof ForecastSchema>

export const ForecastResultSchema = v.pipe(
  v.pipe(
    v.array(ForecastSchema),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.metadata({ ref: 'forecastResult' }),
)

export type ForecastResult = v.InferOutput<typeof ForecastResultSchema>

export const ProtectionResultSchema = v.pipe(
  v.object({
    ozone: v.number(),
    ozone_time: v.string(),
    uv: v.number(),
    uv_max: v.number(),
    uv_max_time: v.string(),
    uv_time: v.string(),
  }),
  v.metadata({ ref: 'protectionResult' }),
)

export type ProtectionResult = v.InferOutput<typeof ProtectionResultSchema>

export const UvIndexResultSchema = v.pipe(
  v.object({ from_time: v.string(), from_uv: v.number(), to_time: v.string(), to_uv: v.number() }),
  v.metadata({ ref: 'uvIndexResult' }),
)

export type UvIndexResult = v.InferOutput<typeof UvIndexResultSchema>
