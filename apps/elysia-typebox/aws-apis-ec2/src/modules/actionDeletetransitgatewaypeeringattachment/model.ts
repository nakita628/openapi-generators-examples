import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetransitgatewaypeeringattachmentModel = {
  GET_DeleteTransitGatewayPeeringAttachmentQuery: t.Object({
    TransitGatewayAttachmentId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteTransitGatewayPeeringAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteTransitGatewayPeeringAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTransitGatewayPeeringAttachmentQuery: t.Object({
    Action: t.Literal('DeleteTransitGatewayPeeringAttachment'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteTransitGatewayPeeringAttachmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetransitgatewaypeeringattachmentModel = {
  [k in keyof typeof ActionDeletetransitgatewaypeeringattachmentModel]: UnwrapSchema<
    (typeof ActionDeletetransitgatewaypeeringattachmentModel)[k]
  >
}
