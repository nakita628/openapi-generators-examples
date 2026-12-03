import { t, type UnwrapSchema } from 'elysia'

export const ActionEnabletransitgatewayroutetablepropagationModel = {
  GET_EnableTransitGatewayRouteTablePropagationQuery: t.Object({
    TransitGatewayRouteTableId: t.String(),
    TransitGatewayAttachmentId: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    TransitGatewayRouteTableAnnouncementId: t.Optional(t.String()),
    Action: t.Literal('EnableTransitGatewayRouteTablePropagation'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_EnableTransitGatewayRouteTablePropagationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableTransitGatewayRouteTablePropagationQuery: t.Object({
    Action: t.Literal('EnableTransitGatewayRouteTablePropagation'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_EnableTransitGatewayRouteTablePropagationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnabletransitgatewayroutetablepropagationModel = {
  [k in keyof typeof ActionEnabletransitgatewayroutetablepropagationModel]: UnwrapSchema<
    (typeof ActionEnabletransitgatewayroutetablepropagationModel)[k]
  >
}
