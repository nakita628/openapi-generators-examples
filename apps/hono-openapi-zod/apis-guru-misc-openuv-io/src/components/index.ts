import * as z from 'zod'

export const ErrorSchema = z.object({ error: z.string() }).meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ForecastSchema = z
  .object({ uv: z.number(), uv_time: z.string() })
  .meta({ ref: 'forecast' })

export type Forecast = z.infer<typeof ForecastSchema>

export const ForecastResultSchema = z
  .array(ForecastSchema)
  .refine((val) => new Set(val).size === val.length)
  .meta({ ref: 'forecastResult' })

export type ForecastResult = z.infer<typeof ForecastResultSchema>

export const ProtectionResultSchema = z
  .object({
    ozone: z.number(),
    ozone_time: z.string(),
    uv: z.number(),
    uv_max: z.number(),
    uv_max_time: z.string(),
    uv_time: z.string(),
  })
  .meta({ ref: 'protectionResult' })

export type ProtectionResult = z.infer<typeof ProtectionResultSchema>

export const UvIndexResultSchema = z
  .object({ from_time: z.string(), from_uv: z.number(), to_time: z.string(), to_uv: z.number() })
  .meta({ ref: 'uvIndexResult' })

export type UvIndexResult = z.infer<typeof UvIndexResultSchema>
