import { t, type UnwrapSchema } from 'elysia'
import { ProtocolValueSchema, TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatetransitgatewayconnectModel = {
  GET_CreateTransitGatewayConnectQuery: t.Object({
    TransportTransitGatewayAttachmentId: t.String(),
    Options: t.ObjectString(
      { Protocol: t.Intersect([ProtocolValueSchema, t.Unknown()]) },
      { description: 'The options for a Connect attachment.' },
    ),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateTransitGatewayConnect'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTransitGatewayConnectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTransitGatewayConnectQuery: t.Object({
    Action: t.Literal('CreateTransitGatewayConnect'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTransitGatewayConnectHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetransitgatewayconnectModel = {
  [k in keyof typeof ActionCreatetransitgatewayconnectModel]: UnwrapSchema<
    (typeof ActionCreatetransitgatewayconnectModel)[k]
  >
}
