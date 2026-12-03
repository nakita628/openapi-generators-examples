import { t, type UnwrapSchema } from 'elysia'

export const ActionUnassignipv6addressesModel = {
  GET_UnassignIpv6AddressesQuery: t.Object({
    Ipv6Addresses: t.Optional(t.Array(t.String())),
    Ipv6Prefix: t.Optional(t.Array(t.String())),
    NetworkInterfaceId: t.String(),
    Action: t.Literal('UnassignIpv6Addresses'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_UnassignIpv6AddressesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UnassignIpv6AddressesQuery: t.Object({
    Action: t.Literal('UnassignIpv6Addresses'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_UnassignIpv6AddressesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUnassignipv6addressesModel = {
  [k in keyof typeof ActionUnassignipv6addressesModel]: UnwrapSchema<
    (typeof ActionUnassignipv6addressesModel)[k]
  >
}
