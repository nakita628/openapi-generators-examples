import { t, type UnwrapSchema } from 'elysia'

export const ActionReplacetransitgatewayrouteModel = {
  GET_ReplaceTransitGatewayRouteQuery: t.Object({
    DestinationCidrBlock: t.String(),
    TransitGatewayRouteTableId: t.String(),
    TransitGatewayAttachmentId: t.Optional(t.String()),
    Blackhole: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ReplaceTransitGatewayRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ReplaceTransitGatewayRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ReplaceTransitGatewayRouteQuery: t.Object({
    Action: t.Literal('ReplaceTransitGatewayRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ReplaceTransitGatewayRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionReplacetransitgatewayrouteModel = {
  [k in keyof typeof ActionReplacetransitgatewayrouteModel]: UnwrapSchema<
    (typeof ActionReplacetransitgatewayrouteModel)[k]
  >
}
