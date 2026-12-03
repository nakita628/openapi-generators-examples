import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletemetricstreamModel = {
  GET_DeleteMetricStreamQuery: t.Object({
    Name: t.String({ minLength: 1, maxLength: 255 }),
    Action: t.Literal('DeleteMetricStream'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_DeleteMetricStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteMetricStreamQuery: t.Object({
    Action: t.Literal('DeleteMetricStream'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_DeleteMetricStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletemetricstreamModel = {
  [k in keyof typeof ActionDeletemetricstreamModel]: UnwrapSchema<
    (typeof ActionDeletemetricstreamModel)[k]
  >
}
