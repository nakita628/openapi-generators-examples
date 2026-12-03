import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetransitgatewayvpcattachmentModel = {
  GET_DeleteTransitGatewayVpcAttachmentQuery: t.Object({
    TransitGatewayAttachmentId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteTransitGatewayVpcAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteTransitGatewayVpcAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTransitGatewayVpcAttachmentQuery: t.Object({
    Action: t.Literal('DeleteTransitGatewayVpcAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteTransitGatewayVpcAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetransitgatewayvpcattachmentModel = {
  [k in keyof typeof ActionDeletetransitgatewayvpcattachmentModel]: UnwrapSchema<
    (typeof ActionDeletetransitgatewayvpcattachmentModel)[k]
  >
}
