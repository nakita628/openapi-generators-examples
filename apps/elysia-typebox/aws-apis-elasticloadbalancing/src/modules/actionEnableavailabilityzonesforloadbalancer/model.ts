import { t, type UnwrapSchema } from 'elysia'

export const ActionEnableavailabilityzonesforloadbalancerModel = {
  GET_EnableAvailabilityZonesForLoadBalancerQuery: t.Object({
    LoadBalancerName: t.String(),
    AvailabilityZones: t.Array(t.String()),
    Action: t.Literal('EnableAvailabilityZonesForLoadBalancer'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_EnableAvailabilityZonesForLoadBalancerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableAvailabilityZonesForLoadBalancerQuery: t.Object({
    Action: t.Literal('EnableAvailabilityZonesForLoadBalancer'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_EnableAvailabilityZonesForLoadBalancerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnableavailabilityzonesforloadbalancerModel = {
  [k in keyof typeof ActionEnableavailabilityzonesforloadbalancerModel]: UnwrapSchema<
    (typeof ActionEnableavailabilityzonesforloadbalancerModel)[k]
  >
}
