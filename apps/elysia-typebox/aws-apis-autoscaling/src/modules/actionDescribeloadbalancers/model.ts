import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeloadbalancersModel = {
  GET_DescribeLoadBalancersQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    NextToken: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('DescribeLoadBalancers'),
    Version: t.Literal('2011-01-01'),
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
    Action: t.Literal('DescribeLoadBalancers'),
    Version: t.Literal('2011-01-01'),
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
