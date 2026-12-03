import { t, type UnwrapSchema } from 'elysia'

export const ActionRegistertransitgatewaymulticastgroupsourcesModel = {
  GET_RegisterTransitGatewayMulticastGroupSourcesQuery: t.Object({
    TransitGatewayMulticastDomainId: t.String(),
    GroupIpAddress: t.Optional(t.String()),
    NetworkInterfaceIds: t.Array(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('RegisterTransitGatewayMulticastGroupSources'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RegisterTransitGatewayMulticastGroupSourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RegisterTransitGatewayMulticastGroupSourcesQuery: t.Object({
    Action: t.Literal('RegisterTransitGatewayMulticastGroupSources'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RegisterTransitGatewayMulticastGroupSourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRegistertransitgatewaymulticastgroupsourcesModel = {
  [k in keyof typeof ActionRegistertransitgatewaymulticastgroupsourcesModel]: UnwrapSchema<
    (typeof ActionRegistertransitgatewaymulticastgroupsourcesModel)[k]
  >
}
