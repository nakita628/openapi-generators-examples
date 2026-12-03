import { t, type UnwrapSchema } from 'elysia'

export const ActionRejecttransitgatewayvpcattachmentModel = {
  GET_RejectTransitGatewayVpcAttachmentQuery: t.Object({
    TransitGatewayAttachmentId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('RejectTransitGatewayVpcAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RejectTransitGatewayVpcAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RejectTransitGatewayVpcAttachmentQuery: t.Object({
    Action: t.Literal('RejectTransitGatewayVpcAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RejectTransitGatewayVpcAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRejecttransitgatewayvpcattachmentModel = {
  [k in keyof typeof ActionRejecttransitgatewayvpcattachmentModel]: UnwrapSchema<
    (typeof ActionRejecttransitgatewayvpcattachmentModel)[k]
  >
}
