import { t, type UnwrapSchema } from 'elysia'

export const ActionListmetricstreamsModel = {
  GET_ListMetricStreamsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    Action: t.Literal('ListMetricStreams'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_ListMetricStreamsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListMetricStreamsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListMetricStreams'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_ListMetricStreamsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListmetricstreamsModel = {
  [k in keyof typeof ActionListmetricstreamsModel]: UnwrapSchema<
    (typeof ActionListmetricstreamsModel)[k]
  >
}
