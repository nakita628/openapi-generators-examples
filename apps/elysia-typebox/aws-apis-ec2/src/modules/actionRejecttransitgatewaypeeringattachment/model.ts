import { t, type UnwrapSchema } from 'elysia'

export const ActionRejecttransitgatewaypeeringattachmentModel = {
  GET_RejectTransitGatewayPeeringAttachmentQuery: t.Object({
    TransitGatewayAttachmentId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('RejectTransitGatewayPeeringAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RejectTransitGatewayPeeringAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RejectTransitGatewayPeeringAttachmentQuery: t.Object({
    Action: t.Literal('RejectTransitGatewayPeeringAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RejectTransitGatewayPeeringAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRejecttransitgatewaypeeringattachmentModel = {
  [k in keyof typeof ActionRejecttransitgatewaypeeringattachmentModel]: UnwrapSchema<
    (typeof ActionRejecttransitgatewaypeeringattachmentModel)[k]
  >
}
