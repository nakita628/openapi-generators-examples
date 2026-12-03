import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribelistenersModel = {
  GET_DescribeListenersQuery: t.Object({
    LoadBalancerArn: t.Optional(t.String()),
    ListenerArns: t.Optional(t.Array(t.String())),
    Marker: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ minimum: 1, maximum: 400 })),
    Action: t.Literal('DescribeListeners'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_DescribeListenersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeListenersQuery: t.Object({
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeListeners'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_DescribeListenersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribelistenersModel = {
  [k in keyof typeof ActionDescribelistenersModel]: UnwrapSchema<
    (typeof ActionDescribelistenersModel)[k]
  >
}
