import { t, type UnwrapSchema } from 'elysia'
import { DynamicRoutingValueSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatetransitgatewaypeeringattachmentModel = {
  GET_CreateTransitGatewayPeeringAttachmentQuery: t.Object({
    TransitGatewayId: t.String(),
    PeerTransitGatewayId: t.String(),
    PeerAccountId: t.String(),
    PeerRegion: t.String(),
    Options: t.Optional(
      t.ObjectString(
        { DynamicRouting: t.Optional(t.Intersect([DynamicRoutingValueSchema, t.Unknown()])) },
        {
          description:
            'Describes whether dynamic routing is enabled or disabled for the transit gateway peering request.',
        },
      ),
    ),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateTransitGatewayPeeringAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTransitGatewayPeeringAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTransitGatewayPeeringAttachmentQuery: t.Object({
    Action: t.Literal('CreateTransitGatewayPeeringAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTransitGatewayPeeringAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetransitgatewaypeeringattachmentModel = {
  [k in keyof typeof ActionCreatetransitgatewaypeeringattachmentModel]: UnwrapSchema<
    (typeof ActionCreatetransitgatewaypeeringattachmentModel)[k]
  >
}
