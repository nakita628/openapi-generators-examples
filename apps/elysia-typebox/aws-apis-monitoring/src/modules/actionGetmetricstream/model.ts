import { t, type UnwrapSchema } from 'elysia'

export const ActionGetmetricstreamModel = {
  GET_GetMetricStreamQuery: t.Object({
    Name: t.String({ minLength: 1, maxLength: 255 }),
    Action: t.Literal('GetMetricStream'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_GetMetricStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetMetricStreamQuery: t.Object({
    Action: t.Literal('GetMetricStream'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_GetMetricStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetmetricstreamModel = {
  [k in keyof typeof ActionGetmetricstreamModel]: UnwrapSchema<
    (typeof ActionGetmetricstreamModel)[k]
  >
}
