import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetransitgatewayconnectpeerModel = {
  GET_DeleteTransitGatewayConnectPeerQuery: t.Object({
    TransitGatewayConnectPeerId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteTransitGatewayConnectPeer'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteTransitGatewayConnectPeerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTransitGatewayConnectPeerQuery: t.Object({
    Action: t.Literal('DeleteTransitGatewayConnectPeer'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteTransitGatewayConnectPeerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetransitgatewayconnectpeerModel = {
  [k in keyof typeof ActionDeletetransitgatewayconnectpeerModel]: UnwrapSchema<
    (typeof ActionDeletetransitgatewayconnectpeerModel)[k]
  >
}
