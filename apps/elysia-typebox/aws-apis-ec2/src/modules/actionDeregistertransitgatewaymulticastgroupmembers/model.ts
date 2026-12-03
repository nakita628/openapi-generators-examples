import { t, type UnwrapSchema } from 'elysia'

export const ActionDeregistertransitgatewaymulticastgroupmembersModel = {
  GET_DeregisterTransitGatewayMulticastGroupMembersQuery: t.Object({
    TransitGatewayMulticastDomainId: t.Optional(t.String()),
    GroupIpAddress: t.Optional(t.String()),
    NetworkInterfaceIds: t.Optional(t.Array(t.String())),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeregisterTransitGatewayMulticastGroupMembers'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeregisterTransitGatewayMulticastGroupMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeregisterTransitGatewayMulticastGroupMembersQuery: t.Object({
    Action: t.Literal('DeregisterTransitGatewayMulticastGroupMembers'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeregisterTransitGatewayMulticastGroupMembersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeregistertransitgatewaymulticastgroupmembersModel = {
  [k in keyof typeof ActionDeregistertransitgatewaymulticastgroupmembersModel]: UnwrapSchema<
    (typeof ActionDeregistertransitgatewaymulticastgroupmembersModel)[k]
  >
}
