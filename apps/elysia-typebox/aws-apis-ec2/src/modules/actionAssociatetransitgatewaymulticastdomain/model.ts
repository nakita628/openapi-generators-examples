import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociatetransitgatewaymulticastdomainModel = {
  GET_AssociateTransitGatewayMulticastDomainQuery: t.Object({
    TransitGatewayMulticastDomainId: t.String(),
    TransitGatewayAttachmentId: t.String(),
    SubnetIds: t.Array(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AssociateTransitGatewayMulticastDomain'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssociateTransitGatewayMulticastDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateTransitGatewayMulticastDomainQuery: t.Object({
    Action: t.Literal('AssociateTransitGatewayMulticastDomain'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssociateTransitGatewayMulticastDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociatetransitgatewaymulticastdomainModel = {
  [k in keyof typeof ActionAssociatetransitgatewaymulticastdomainModel]: UnwrapSchema<
    (typeof ActionAssociatetransitgatewaymulticastdomainModel)[k]
  >
}
