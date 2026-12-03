import { t, type UnwrapSchema } from 'elysia'

export const ActionStopmetricstreamsModel = {
  GET_StopMetricStreamsQuery: t.Object({
    Names: t.Array(t.String({ minLength: 1, maxLength: 255 })),
    Action: t.Literal('StopMetricStreams'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_StopMetricStreamsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StopMetricStreamsQuery: t.Object({
    Action: t.Literal('StopMetricStreams'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_StopMetricStreamsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStopmetricstreamsModel = {
  [k in keyof typeof ActionStopmetricstreamsModel]: UnwrapSchema<
    (typeof ActionStopmetricstreamsModel)[k]
  >
}
