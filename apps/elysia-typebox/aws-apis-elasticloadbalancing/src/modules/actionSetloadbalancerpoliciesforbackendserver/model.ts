import { t, type UnwrapSchema } from 'elysia'

export const ActionSetloadbalancerpoliciesforbackendserverModel = {
  GET_SetLoadBalancerPoliciesForBackendServerQuery: t.Object({
    LoadBalancerName: t.String(),
    InstancePort: t.Integer({ maximum: 9007199254740991 }),
    PolicyNames: t.Array(t.String()),
    Action: t.Literal('SetLoadBalancerPoliciesForBackendServer'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_SetLoadBalancerPoliciesForBackendServerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetLoadBalancerPoliciesForBackendServerQuery: t.Object({
    Action: t.Literal('SetLoadBalancerPoliciesForBackendServer'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_SetLoadBalancerPoliciesForBackendServerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetloadbalancerpoliciesforbackendserverModel = {
  [k in keyof typeof ActionSetloadbalancerpoliciesforbackendserverModel]: UnwrapSchema<
    (typeof ActionSetloadbalancerpoliciesforbackendserverModel)[k]
  >
}
