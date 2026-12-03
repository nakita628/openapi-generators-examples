import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeloadbalancertargetgroupsModel = {
  GET_DescribeLoadBalancerTargetGroupsQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    NextToken: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('DescribeLoadBalancerTargetGroups'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DescribeLoadBalancerTargetGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeLoadBalancerTargetGroupsQuery: t.Object({
    Action: t.Literal('DescribeLoadBalancerTargetGroups'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DescribeLoadBalancerTargetGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeloadbalancertargetgroupsModel = {
  [k in keyof typeof ActionDescribeloadbalancertargetgroupsModel]: UnwrapSchema<
    (typeof ActionDescribeloadbalancertargetgroupsModel)[k]
  >
}
