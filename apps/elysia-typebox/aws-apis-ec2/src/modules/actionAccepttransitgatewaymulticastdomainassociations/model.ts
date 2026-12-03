import { t, type UnwrapSchema } from 'elysia'

export const ActionAccepttransitgatewaymulticastdomainassociationsModel = {
  GET_AcceptTransitGatewayMulticastDomainAssociationsQuery: t.Object({
    TransitGatewayMulticastDomainId: t.Optional(t.String()),
    TransitGatewayAttachmentId: t.Optional(t.String()),
    SubnetIds: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AcceptTransitGatewayMulticastDomainAssociations'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AcceptTransitGatewayMulticastDomainAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AcceptTransitGatewayMulticastDomainAssociationsQuery: t.Object({
    Action: t.Literal('AcceptTransitGatewayMulticastDomainAssociations'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AcceptTransitGatewayMulticastDomainAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAccepttransitgatewaymulticastdomainassociationsModel = {
  [k in keyof typeof ActionAccepttransitgatewaymulticastdomainassociationsModel]: UnwrapSchema<
    (typeof ActionAccepttransitgatewaymulticastdomainassociationsModel)[k]
  >
}
