import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeloadbalancerattributesModel = {
  GET_DescribeLoadBalancerAttributesQuery: t.Object({
    LoadBalancerName: t.String(),
    Action: t.Literal('DescribeLoadBalancerAttributes'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_DescribeLoadBalancerAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeLoadBalancerAttributesQuery: t.Object({
    Action: t.Literal('DescribeLoadBalancerAttributes'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_DescribeLoadBalancerAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeloadbalancerattributesModel = {
  [k in keyof typeof ActionDescribeloadbalancerattributesModel]: UnwrapSchema<
    (typeof ActionDescribeloadbalancerattributesModel)[k]
  >
}
