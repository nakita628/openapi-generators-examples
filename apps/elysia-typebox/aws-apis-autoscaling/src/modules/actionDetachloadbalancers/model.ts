import { t, type UnwrapSchema } from 'elysia'

export const ActionDetachloadbalancersModel = {
  GET_DetachLoadBalancersQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    LoadBalancerNames: t.Array(t.String({ minLength: 1, maxLength: 255 })),
    Action: t.Literal('DetachLoadBalancers'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DetachLoadBalancersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DetachLoadBalancersQuery: t.Object({
    Action: t.Literal('DetachLoadBalancers'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DetachLoadBalancersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDetachloadbalancersModel = {
  [k in keyof typeof ActionDetachloadbalancersModel]: UnwrapSchema<
    (typeof ActionDetachloadbalancersModel)[k]
  >
}
