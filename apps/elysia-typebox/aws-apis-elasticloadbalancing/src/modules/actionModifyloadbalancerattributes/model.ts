import { t, type UnwrapSchema } from 'elysia'
import {
  AccessLogSchema,
  AdditionalAttributesSchema,
  ConnectionDrainingSchema,
  ConnectionSettingsSchema,
  CrossZoneLoadBalancingSchema,
} from '../../components/schemas'

export const ActionModifyloadbalancerattributesModel = {
  GET_ModifyLoadBalancerAttributesQuery: t.Object({
    LoadBalancerName: t.String(),
    LoadBalancerAttributes: t.ObjectString(
      {
        CrossZoneLoadBalancing: t.Optional(
          t.Intersect([CrossZoneLoadBalancingSchema, t.Unknown()]),
        ),
        AccessLog: t.Optional(t.Intersect([AccessLogSchema, t.Unknown()])),
        ConnectionDraining: t.Optional(t.Intersect([ConnectionDrainingSchema, t.Unknown()])),
        ConnectionSettings: t.Optional(t.Intersect([ConnectionSettingsSchema, t.Unknown()])),
        AdditionalAttributes: t.Optional(t.Intersect([AdditionalAttributesSchema, t.Unknown()])),
      },
      { description: 'The attributes for a load balancer.' },
    ),
    Action: t.Literal('ModifyLoadBalancerAttributes'),
    Version: t.Literal('2012-06-01'),
  }),
  GET_ModifyLoadBalancerAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyLoadBalancerAttributesQuery: t.Object({
    Action: t.Literal('ModifyLoadBalancerAttributes'),
    Version: t.Literal('2012-06-01'),
  }),
  POST_ModifyLoadBalancerAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyloadbalancerattributesModel = {
  [k in keyof typeof ActionModifyloadbalancerattributesModel]: UnwrapSchema<
    (typeof ActionModifyloadbalancerattributesModel)[k]
  >
}
