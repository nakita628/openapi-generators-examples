import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetransitgatewayprefixlistreferenceModel = {
  GET_DeleteTransitGatewayPrefixListReferenceQuery: t.Object({
    TransitGatewayRouteTableId: t.String(),
    PrefixListId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteTransitGatewayPrefixListReference'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteTransitGatewayPrefixListReferenceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTransitGatewayPrefixListReferenceQuery: t.Object({
    Action: t.Literal('DeleteTransitGatewayPrefixListReference'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteTransitGatewayPrefixListReferenceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetransitgatewayprefixlistreferenceModel = {
  [k in keyof typeof ActionDeletetransitgatewayprefixlistreferenceModel]: UnwrapSchema<
    (typeof ActionDeletetransitgatewayprefixlistreferenceModel)[k]
  >
}
