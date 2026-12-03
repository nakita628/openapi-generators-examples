import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetransitgatewayrouteModel = {
  GET_DeleteTransitGatewayRouteQuery: t.Object({
    TransitGatewayRouteTableId: t.String(),
    DestinationCidrBlock: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteTransitGatewayRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteTransitGatewayRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTransitGatewayRouteQuery: t.Object({
    Action: t.Literal('DeleteTransitGatewayRoute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteTransitGatewayRouteHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetransitgatewayrouteModel = {
  [k in keyof typeof ActionDeletetransitgatewayrouteModel]: UnwrapSchema<
    (typeof ActionDeletetransitgatewayrouteModel)[k]
  >
}
