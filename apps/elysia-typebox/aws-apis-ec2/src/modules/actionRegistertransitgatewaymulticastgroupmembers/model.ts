import { t, type UnwrapSchema } from 'elysia'

export const ActionRegistertransitgatewaymulticastgroupmembersModel = {
  GET_RegisterTransitGatewayMulticastGroupMembersQuery: t.Object({
    TransitGatewayMulticastDomainId: t.String(),
    GroupIpAddress: t.Optional(t.String()),
    NetworkInterfaceIds: t.Array(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('RegisterTransitGatewayMulticastGroupMembers'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RegisterTransitGatewayMulticastGroupMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RegisterTransitGatewayMulticastGroupMembersQuery: t.Object({
    Action: t.Literal('RegisterTransitGatewayMulticastGroupMembers'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RegisterTransitGatewayMulticastGroupMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRegistertransitgatewaymulticastgroupmembersModel = {
  [k in keyof typeof ActionRegistertransitgatewaymulticastgroupmembersModel]: UnwrapSchema<
    (typeof ActionRegistertransitgatewaymulticastgroupmembersModel)[k]
  >
}
