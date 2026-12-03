import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteloadbalancerpolicyModel = {
  GET_DeleteLoadBalancerPolicyQuery: t.Object({
    LoadBalancerName: t.String(),
    PolicyName: t.String(),
    Action: t.Literal('DeleteLoadBalancerPolicy'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_DeleteLoadBalancerPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteLoadBalancerPolicyQuery: t.Object({
    Action: t.Literal('DeleteLoadBalancerPolicy'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_DeleteLoadBalancerPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteloadbalancerpolicyModel = {
  [k in keyof typeof ActionDeleteloadbalancerpolicyModel]: UnwrapSchema<
    (typeof ActionDeleteloadbalancerpolicyModel)[k]
  >
}
