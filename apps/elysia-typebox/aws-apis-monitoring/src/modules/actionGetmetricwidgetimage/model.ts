import { t, type UnwrapSchema } from 'elysia'

export const ActionGetmetricwidgetimageModel = {
  GET_GetMetricWidgetImageQuery: t.Object({
    MetricWidget: t.String(),
    OutputFormat: t.Optional(t.String()),
    Action: t.Literal('GetMetricWidgetImage'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_GetMetricWidgetImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetMetricWidgetImageQuery: t.Object({
    Action: t.Literal('GetMetricWidgetImage'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_GetMetricWidgetImageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetmetricwidgetimageModel = {
  [k in keyof typeof ActionGetmetricwidgetimageModel]: UnwrapSchema<
    (typeof ActionGetmetricwidgetimageModel)[k]
  >
}
