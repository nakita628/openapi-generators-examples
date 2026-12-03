import { t, type UnwrapSchema } from 'elysia'

export const ActionDisassociatetransitgatewayroutetableModel = {
  GET_DisassociateTransitGatewayRouteTableQuery: t.Object({
    TransitGatewayRouteTableId: t.String(),
    TransitGatewayAttachmentId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisassociateTransitGatewayRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisassociateTransitGatewayRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisassociateTransitGatewayRouteTableQuery: t.Object({
    Action: t.Literal('DisassociateTransitGatewayRouteTable'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisassociateTransitGatewayRouteTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisassociatetransitgatewayroutetableModel = {
  [k in keyof typeof ActionDisassociatetransitgatewayroutetableModel]: UnwrapSchema<
    (typeof ActionDisassociatetransitgatewayroutetableModel)[k]
  >
}
