import { t, type UnwrapSchema } from 'elysia'
import { LongSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatetransitgatewayconnectpeerModel = {
  GET_CreateTransitGatewayConnectPeerQuery: t.Object({
    TransitGatewayAttachmentId: t.String(),
    TransitGatewayAddress: t.Optional(t.String()),
    PeerAddress: t.String(),
    BgpOptions: t.Optional(
      t.ObjectString(
        { PeerAsn: t.Optional(t.Intersect([LongSchema, t.Unknown()])) },
        { description: 'The BGP options for the Connect attachment.' },
      ),
    ),
    InsideCidrBlocks: t.Array(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateTransitGatewayConnectPeer'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTransitGatewayConnectPeerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTransitGatewayConnectPeerQuery: t.Object({
    Action: t.Literal('CreateTransitGatewayConnectPeer'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTransitGatewayConnectPeerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetransitgatewayconnectpeerModel = {
  [k in keyof typeof ActionCreatetransitgatewayconnectpeerModel]: UnwrapSchema<
    (typeof ActionCreatetransitgatewayconnectpeerModel)[k]
  >
}
