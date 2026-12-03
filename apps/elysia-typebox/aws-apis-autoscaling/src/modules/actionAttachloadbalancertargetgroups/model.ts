import { t, type UnwrapSchema } from 'elysia'

export const ActionAttachloadbalancertargetgroupsModel = {
  GET_AttachLoadBalancerTargetGroupsQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    TargetGroupARNs: t.Array(t.String({ minLength: 1, maxLength: 511 })),
    Action: t.Literal('AttachLoadBalancerTargetGroups'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_AttachLoadBalancerTargetGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AttachLoadBalancerTargetGroupsQuery: t.Object({
    Action: t.Literal('AttachLoadBalancerTargetGroups'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_AttachLoadBalancerTargetGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAttachloadbalancertargetgroupsModel = {
  [k in keyof typeof ActionAttachloadbalancertargetgroupsModel]: UnwrapSchema<
    (typeof ActionAttachloadbalancertargetgroupsModel)[k]
  >
}
