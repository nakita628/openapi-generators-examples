import { t, type UnwrapSchema } from 'elysia'

export const ActionDisableavailabilityzonesforloadbalancerModel = {
  GET_DisableAvailabilityZonesForLoadBalancerQuery: t.Object({
    LoadBalancerName: t.String(),
    AvailabilityZones: t.Array(t.String()),
    Action: t.Literal('DisableAvailabilityZonesForLoadBalancer'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_DisableAvailabilityZonesForLoadBalancerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableAvailabilityZonesForLoadBalancerQuery: t.Object({
    Action: t.Literal('DisableAvailabilityZonesForLoadBalancer'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_DisableAvailabilityZonesForLoadBalancerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisableavailabilityzonesforloadbalancerModel = {
  [k in keyof typeof ActionDisableavailabilityzonesforloadbalancerModel]: UnwrapSchema<
    (typeof ActionDisableavailabilityzonesforloadbalancerModel)[k]
  >
}
