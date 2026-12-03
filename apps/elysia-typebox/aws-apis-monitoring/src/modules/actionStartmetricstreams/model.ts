import { t, type UnwrapSchema } from 'elysia'

export const ActionStartmetricstreamsModel = {
  GET_StartMetricStreamsQuery: t.Object({
    Names: t.Array(t.String({ minLength: 1, maxLength: 255 })),
    Action: t.Literal('StartMetricStreams'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_StartMetricStreamsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StartMetricStreamsQuery: t.Object({
    Action: t.Literal('StartMetricStreams'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_StartMetricStreamsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStartmetricstreamsModel = {
  [k in keyof typeof ActionStartmetricstreamsModel]: UnwrapSchema<
    (typeof ActionStartmetricstreamsModel)[k]
  >
}
