import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociatetransitgatewaypolicytableModel = {
  GET_AssociateTransitGatewayPolicyTableQuery: t.Object({
    TransitGatewayPolicyTableId: t.String(),
    TransitGatewayAttachmentId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AssociateTransitGatewayPolicyTable'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateTransitGatewayPolicyTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateTransitGatewayPolicyTableQuery: t.Object({
    Action: t.Literal('AssociateTransitGatewayPolicyTable'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateTransitGatewayPolicyTableHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociatetransitgatewaypolicytableModel = {
  [k in keyof typeof ActionAssociatetransitgatewaypolicytableModel]: UnwrapSchema<
    (typeof ActionAssociatetransitgatewaypolicytableModel)[k]
  >
}
