import { t, type UnwrapSchema } from 'elysia'

export const ActionDisablemetricscollectionModel = {
  GET_DisableMetricsCollectionQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    Metrics: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 255 }))),
    Action: t.Literal('DisableMetricsCollection'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DisableMetricsCollectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableMetricsCollectionQuery: t.Object({
    Action: t.Literal('DisableMetricsCollection'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DisableMetricsCollectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisablemetricscollectionModel = {
  [k in keyof typeof ActionDisablemetricscollectionModel]: UnwrapSchema<
    (typeof ActionDisablemetricscollectionModel)[k]
  >
}
