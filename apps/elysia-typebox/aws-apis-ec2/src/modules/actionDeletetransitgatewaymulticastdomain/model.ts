import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletetransitgatewaymulticastdomainModel = {
  GET_DeleteTransitGatewayMulticastDomainQuery: t.Object({
    TransitGatewayMulticastDomainId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteTransitGatewayMulticastDomain'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteTransitGatewayMulticastDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteTransitGatewayMulticastDomainQuery: t.Object({
    Action: t.Literal('DeleteTransitGatewayMulticastDomain'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteTransitGatewayMulticastDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletetransitgatewaymulticastdomainModel = {
  [k in keyof typeof ActionDeletetransitgatewaymulticastdomainModel]: UnwrapSchema<
    (typeof ActionDeletetransitgatewaymulticastdomainModel)[k]
  >
}
