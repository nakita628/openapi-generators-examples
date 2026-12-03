import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetransitgatewayconnectModel = {
  GET_DeleteTransitGatewayConnectQuery: t.Object({
    TransitGatewayAttachmentId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteTransitGatewayConnect'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteTransitGatewayConnectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTransitGatewayConnectQuery: t.Object({
    Action: t.Literal('DeleteTransitGatewayConnect'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteTransitGatewayConnectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetransitgatewayconnectModel = {
  [k in keyof typeof ActionDeletetransitgatewayconnectModel]: UnwrapSchema<
    (typeof ActionDeletetransitgatewayconnectModel)[k]
  >
}
