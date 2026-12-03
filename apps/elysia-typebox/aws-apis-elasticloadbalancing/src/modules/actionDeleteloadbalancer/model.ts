import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteloadbalancerModel = {
  GET_DeleteLoadBalancerQuery: t.Object({
    LoadBalancerName: t.String(),
    Action: t.Literal('DeleteLoadBalancer'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_DeleteLoadBalancerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteLoadBalancerQuery: t.Object({
    Action: t.Literal('DeleteLoadBalancer'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_DeleteLoadBalancerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteloadbalancerModel = {
  [k in keyof typeof ActionDeleteloadbalancerModel]: UnwrapSchema<
    (typeof ActionDeleteloadbalancerModel)[k]
  >
}
