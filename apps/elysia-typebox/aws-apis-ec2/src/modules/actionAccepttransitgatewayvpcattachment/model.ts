import { t, type UnwrapSchema } from 'elysia'

export const ActionAccepttransitgatewayvpcattachmentModel = {
  GET_AcceptTransitGatewayVpcAttachmentQuery: t.Object({
    TransitGatewayAttachmentId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AcceptTransitGatewayVpcAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AcceptTransitGatewayVpcAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AcceptTransitGatewayVpcAttachmentQuery: t.Object({
    Action: t.Literal('AcceptTransitGatewayVpcAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AcceptTransitGatewayVpcAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAccepttransitgatewayvpcattachmentModel = {
  [k in keyof typeof ActionAccepttransitgatewayvpcattachmentModel]: UnwrapSchema<
    (typeof ActionAccepttransitgatewayvpcattachmentModel)[k]
  >
}
