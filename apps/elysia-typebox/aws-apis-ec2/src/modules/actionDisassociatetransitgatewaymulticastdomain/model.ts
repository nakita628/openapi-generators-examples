import { t, type UnwrapSchema } from 'elysia'

export const ActionDisassociatetransitgatewaymulticastdomainModel = {
  GET_DisassociateTransitGatewayMulticastDomainQuery: t.Object({
    TransitGatewayMulticastDomainId: t.String(),
    TransitGatewayAttachmentId: t.String(),
    SubnetIds: t.Array(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisassociateTransitGatewayMulticastDomain'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisassociateTransitGatewayMulticastDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisassociateTransitGatewayMulticastDomainQuery: t.Object({
    Action: t.Literal('DisassociateTransitGatewayMulticastDomain'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisassociateTransitGatewayMulticastDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisassociatetransitgatewaymulticastdomainModel = {
  [k in keyof typeof ActionDisassociatetransitgatewaymulticastdomainModel]: UnwrapSchema<
    (typeof ActionDisassociatetransitgatewaymulticastdomainModel)[k]
  >
}
