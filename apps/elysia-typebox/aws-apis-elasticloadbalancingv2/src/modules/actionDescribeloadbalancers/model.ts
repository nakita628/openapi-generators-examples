import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeloadbalancersModel = {
  GET_DescribeLoadBalancersQuery: t.Object({
    LoadBalancerArns: t.Optional(t.Array(t.String())),
    Names: t.Optional(t.Array(t.String())),
    Marker: t.Optional(t.String()),
    PageSize: t.Optional(t.Integer({ minimum: 1, maximum: 400 })),
    Action: t.Literal('DescribeLoadBalancers'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_DescribeLoadBalancersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeLoadBalancersQuery: t.Object({
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeLoadBalancers'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_DescribeLoadBalancersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeloadbalancersModel = {
  [k in keyof typeof ActionDescribeloadbalancersModel]: UnwrapSchema<
    (typeof ActionDescribeloadbalancersModel)[k]
  >
}
