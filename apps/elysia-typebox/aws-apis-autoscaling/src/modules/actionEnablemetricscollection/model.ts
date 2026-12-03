import { t, type UnwrapSchema } from 'elysia'

export const ActionEnablemetricscollectionModel = {
  GET_EnableMetricsCollectionQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    Metrics: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 255 }))),
    Granularity: t.String({ minLength: 1, maxLength: 255 }),
    Action: t.Literal('EnableMetricsCollection'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_EnableMetricsCollectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableMetricsCollectionQuery: t.Object({
    Action: t.Literal('EnableMetricsCollection'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_EnableMetricsCollectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnablemetricscollectionModel = {
  [k in keyof typeof ActionEnablemetricscollectionModel]: UnwrapSchema<
    (typeof ActionEnablemetricscollectionModel)[k]
  >
}
