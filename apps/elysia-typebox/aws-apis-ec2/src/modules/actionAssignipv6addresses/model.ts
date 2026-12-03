import { t, type UnwrapSchema } from 'elysia'

export const ActionAssignipv6addressesModel = {
  GET_AssignIpv6AddressesQuery: t.Object({
    Ipv6AddressCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Ipv6Addresses: t.Optional(t.Array(t.String())),
    Ipv6PrefixCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Ipv6Prefix: t.Optional(t.Array(t.String())),
    NetworkInterfaceId: t.String(),
    Action: t.Literal('AssignIpv6Addresses'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssignIpv6AddressesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssignIpv6AddressesQuery: t.Object({
    Action: t.Literal('AssignIpv6Addresses'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssignIpv6AddressesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssignipv6addressesModel = {
  [k in keyof typeof ActionAssignipv6addressesModel]: UnwrapSchema<
    (typeof ActionAssignipv6addressesModel)[k]
  >
}
