import { t, type UnwrapSchema } from 'elysia'

export const ActionRejecttransitgatewaymulticastdomainassociationsModel = {
  GET_RejectTransitGatewayMulticastDomainAssociationsQuery: t.Object({
    TransitGatewayMulticastDomainId: t.Optional(t.String()),
    TransitGatewayAttachmentId: t.Optional(t.String()),
    SubnetIds: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('RejectTransitGatewayMulticastDomainAssociations'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RejectTransitGatewayMulticastDomainAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RejectTransitGatewayMulticastDomainAssociationsQuery: t.Object({
    Action: t.Literal('RejectTransitGatewayMulticastDomainAssociations'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RejectTransitGatewayMulticastDomainAssociationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRejecttransitgatewaymulticastdomainassociationsModel = {
  [k in keyof typeof ActionRejecttransitgatewaymulticastdomainassociationsModel]: UnwrapSchema<
    (typeof ActionRejecttransitgatewaymulticastdomainassociationsModel)[k]
  >
}
