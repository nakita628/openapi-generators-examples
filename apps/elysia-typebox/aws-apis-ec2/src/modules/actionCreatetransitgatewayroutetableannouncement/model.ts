import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatetransitgatewayroutetableannouncementModel = {
  GET_CreateTransitGatewayRouteTableAnnouncementQuery: t.Object({
    TransitGatewayRouteTableId: t.String(),
    PeeringAttachmentId: t.String(),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateTransitGatewayRouteTableAnnouncement'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTransitGatewayRouteTableAnnouncementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTransitGatewayRouteTableAnnouncementQuery: t.Object({
    Action: t.Literal('CreateTransitGatewayRouteTableAnnouncement'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTransitGatewayRouteTableAnnouncementHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetransitgatewayroutetableannouncementModel = {
  [k in keyof typeof ActionCreatetransitgatewayroutetableannouncementModel]: UnwrapSchema<
    (typeof ActionCreatetransitgatewayroutetableannouncementModel)[k]
  >
}
