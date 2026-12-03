import { t, type UnwrapSchema } from 'elysia'

export const ActionDetachloadbalancertargetgroupsModel = {
  GET_DetachLoadBalancerTargetGroupsQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    TargetGroupARNs: t.Array(t.String({ minLength: 1, maxLength: 511 })),
    Action: t.Literal('DetachLoadBalancerTargetGroups'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DetachLoadBalancerTargetGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DetachLoadBalancerTargetGroupsQuery: t.Object({
    Action: t.Literal('DetachLoadBalancerTargetGroups'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DetachLoadBalancerTargetGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDetachloadbalancertargetgroupsModel = {
  [k in keyof typeof ActionDetachloadbalancertargetgroupsModel]: UnwrapSchema<
    (typeof ActionDetachloadbalancertargetgroupsModel)[k]
  >
}
