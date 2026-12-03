import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociatetransitgatewayroutetableModel = {
  GET_AssociateTransitGatewayRouteTableQuery: t.Object({
    TransitGatewayRouteTableId: t.String(),
    TransitGatewayAttachmentId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AssociateTransitGatewayRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateTransitGatewayRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateTransitGatewayRouteTableQuery: t.Object({
    Action: t.Literal('AssociateTransitGatewayRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateTransitGatewayRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociatetransitgatewayroutetableModel = {
  [k in keyof typeof ActionAssociatetransitgatewayroutetableModel]: UnwrapSchema<
    (typeof ActionAssociatetransitgatewayroutetableModel)[k]
  >
}
