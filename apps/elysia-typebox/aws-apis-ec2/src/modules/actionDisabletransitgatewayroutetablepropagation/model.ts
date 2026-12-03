import { t, type UnwrapSchema } from 'elysia'

export const ActionDisabletransitgatewayroutetablepropagationModel = {
  GET_DisableTransitGatewayRouteTablePropagationQuery: t.Object({
    TransitGatewayRouteTableId: t.String(),
    TransitGatewayAttachmentId: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    TransitGatewayRouteTableAnnouncementId: t.Optional(t.String()),
    Action: t.Literal('DisableTransitGatewayRouteTablePropagation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisableTransitGatewayRouteTablePropagationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableTransitGatewayRouteTablePropagationQuery: t.Object({
    Action: t.Literal('DisableTransitGatewayRouteTablePropagation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisableTransitGatewayRouteTablePropagationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisabletransitgatewayroutetablepropagationModel = {
  [k in keyof typeof ActionDisabletransitgatewayroutetablepropagationModel]: UnwrapSchema<
    (typeof ActionDisabletransitgatewayroutetablepropagationModel)[k]
  >
}
