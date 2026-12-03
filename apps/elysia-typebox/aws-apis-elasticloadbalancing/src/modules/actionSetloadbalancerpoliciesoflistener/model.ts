import { t, type UnwrapSchema } from 'elysia'

export const ActionSetloadbalancerpoliciesoflistenerModel = {
  GET_SetLoadBalancerPoliciesOfListenerQuery: t.Object({
    LoadBalancerName: t.String(),
    LoadBalancerPort: t.Integer({ maximum: 9007199254740991 }),
    PolicyNames: t.Array(t.String()),
    Action: t.Literal('SetLoadBalancerPoliciesOfListener'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_SetLoadBalancerPoliciesOfListenerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetLoadBalancerPoliciesOfListenerQuery: t.Object({
    Action: t.Literal('SetLoadBalancerPoliciesOfListener'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_SetLoadBalancerPoliciesOfListenerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetloadbalancerpoliciesoflistenerModel = {
  [k in keyof typeof ActionSetloadbalancerpoliciesoflistenerModel]: UnwrapSchema<
    (typeof ActionSetloadbalancerpoliciesoflistenerModel)[k]
  >
}
