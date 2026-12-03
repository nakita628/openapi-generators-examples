import { t, type UnwrapSchema } from 'elysia'

export const ActionAttachloadbalancersModel = {
  GET_AttachLoadBalancersQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    LoadBalancerNames: t.Array(t.String({ minLength: 1, maxLength: 255 })),
    Action: t.Literal('AttachLoadBalancers'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_AttachLoadBalancersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AttachLoadBalancersQuery: t.Object({
    Action: t.Literal('AttachLoadBalancers'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_AttachLoadBalancersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAttachloadbalancersModel = {
  [k in keyof typeof ActionAttachloadbalancersModel]: UnwrapSchema<
    (typeof ActionAttachloadbalancersModel)[k]
  >
}
