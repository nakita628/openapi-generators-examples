import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeloadbalancerpoliciesModel = {
  GET_DescribeLoadBalancerPoliciesQuery: t.Object({
    LoadBalancerName: t.Optional(t.String()),
    PolicyNames: t.Optional(t.Array(t.String())),
    Action: t.Literal('DescribeLoadBalancerPolicies'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_DescribeLoadBalancerPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeLoadBalancerPoliciesQuery: t.Object({
    Action: t.Literal('DescribeLoadBalancerPolicies'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_DescribeLoadBalancerPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeloadbalancerpoliciesModel = {
  [k in keyof typeof ActionDescribeloadbalancerpoliciesModel]: UnwrapSchema<
    (typeof ActionDescribeloadbalancerpoliciesModel)[k]
  >
}
