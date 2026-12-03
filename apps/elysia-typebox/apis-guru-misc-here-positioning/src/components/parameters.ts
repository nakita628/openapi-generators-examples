import { t } from 'elysia'

export const ConfidenceParamsSchema = t.Integer({ minimum: 50, maximum: 99, default: 68 })

export const ContentEncodingParamsSchema = t.Literal('gzip')

export const CorrelationIDParamsSchema = t.String({ format: 'uuid' })

export const DesiredParamsSchema = t.Array(t.Literal('altitude'))

export const FallbackParamsSchema = t.Array(
  t.UnionEnum(['any', 'area', 'singleWifi'], { default: undefined }),
)

export const RequestIDParamsSchema = t.String()

export const RequiredParamsSchema = t.Array(t.Literal('altitude'))
