import { t } from 'elysia'

export const ErrorSchema = t.Object({ error: t.String() })

export const ForecastSchema = t.Object({ uv: t.Number(), uv_time: t.String() })

export const ForecastResultSchema = t.Array(ForecastSchema, { uniqueItems: true, title: 'result' })

export const ProtectionResultSchema = t.Object(
  {
    ozone: t.Number(),
    ozone_time: t.String(),
    uv: t.Number(),
    uv_max: t.Number(),
    uv_max_time: t.String(),
    uv_time: t.String(),
  },
  { title: 'result' },
)

export const UvIndexResultSchema = t.Object(
  { from_time: t.String(), from_uv: t.Number(), to_time: t.String(), to_uv: t.Number() },
  { title: 'result' },
)
