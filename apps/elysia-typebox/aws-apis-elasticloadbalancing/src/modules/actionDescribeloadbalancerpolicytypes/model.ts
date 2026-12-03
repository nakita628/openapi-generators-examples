import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeloadbalancerpolicytypesModel = {
  GET_DescribeLoadBalancerPolicyTypesQuery: t.Object({
    PolicyTypeNames: t.Optional(t.Array(t.String())),
    Action: t.Literal('DescribeLoadBalancerPolicyTypes'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_DescribeLoadBalancerPolicyTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeLoadBalancerPolicyTypesQuery: t.Object({
    Action: t.Literal('DescribeLoadBalancerPolicyTypes'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_DescribeLoadBalancerPolicyTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeloadbalancerpolicytypesModel = {
  [k in keyof typeof ActionDescribeloadbalancerpolicytypesModel]: UnwrapSchema<
    (typeof ActionDescribeloadbalancerpolicytypesModel)[k]
  >
}
