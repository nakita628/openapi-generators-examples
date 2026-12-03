import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatetransitgatewayprefixlistreferenceModel = {
  GET_CreateTransitGatewayPrefixListReferenceQuery: t.Object({
    TransitGatewayRouteTableId: t.String(),
    PrefixListId: t.String(),
    TransitGatewayAttachmentId: t.Optional(t.String()),
    Blackhole: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateTransitGatewayPrefixListReference'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateTransitGatewayPrefixListReferenceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateTransitGatewayPrefixListReferenceQuery: t.Object({
    Action: t.Literal('CreateTransitGatewayPrefixListReference'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateTransitGatewayPrefixListReferenceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatetransitgatewayprefixlistreferenceModel = {
  [k in keyof typeof ActionCreatetransitgatewayprefixlistreferenceModel]: UnwrapSchema<
    (typeof ActionCreatetransitgatewayprefixlistreferenceModel)[k]
  >
}
