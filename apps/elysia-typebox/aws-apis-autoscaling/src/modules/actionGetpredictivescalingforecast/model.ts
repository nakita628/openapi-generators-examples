import { t, type UnwrapSchema } from 'elysia'

export const ActionGetpredictivescalingforecastModel = {
  GET_GetPredictiveScalingForecastQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    PolicyName: t.String({ minLength: 1, maxLength: 255 }),
    StartTime: t.Date(),
    EndTime: t.Date(),
    Action: t.Literal('GetPredictiveScalingForecast'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_GetPredictiveScalingForecastHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetPredictiveScalingForecastQuery: t.Object({
    Action: t.Literal('GetPredictiveScalingForecast'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_GetPredictiveScalingForecastHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetpredictivescalingforecastModel = {
  [k in keyof typeof ActionGetpredictivescalingforecastModel]: UnwrapSchema<
    (typeof ActionGetpredictivescalingforecastModel)[k]
  >
}
