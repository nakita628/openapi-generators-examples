import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetransitgatewayroutetableannouncementModel = {
  GET_DeleteTransitGatewayRouteTableAnnouncementQuery: t.Object({
    TransitGatewayRouteTableAnnouncementId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteTransitGatewayRouteTableAnnouncement'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteTransitGatewayRouteTableAnnouncementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTransitGatewayRouteTableAnnouncementQuery: t.Object({
    Action: t.Literal('DeleteTransitGatewayRouteTableAnnouncement'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteTransitGatewayRouteTableAnnouncementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetransitgatewayroutetableannouncementModel = {
  [k in keyof typeof ActionDeletetransitgatewayroutetableannouncementModel]: UnwrapSchema<
    (typeof ActionDeletetransitgatewayroutetableannouncementModel)[k]
  >
}
