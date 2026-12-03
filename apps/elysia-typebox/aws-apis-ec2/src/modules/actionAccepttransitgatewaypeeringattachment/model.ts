import { t, type UnwrapSchema } from 'elysia'

export const ActionAccepttransitgatewaypeeringattachmentModel = {
  GET_AcceptTransitGatewayPeeringAttachmentQuery: t.Object({
    TransitGatewayAttachmentId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AcceptTransitGatewayPeeringAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AcceptTransitGatewayPeeringAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AcceptTransitGatewayPeeringAttachmentQuery: t.Object({
    Action: t.Literal('AcceptTransitGatewayPeeringAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AcceptTransitGatewayPeeringAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAccepttransitgatewaypeeringattachmentModel = {
  [k in keyof typeof ActionAccepttransitgatewaypeeringattachmentModel]: UnwrapSchema<
    (typeof ActionAccepttransitgatewaypeeringattachmentModel)[k]
  >
}
