import { t, type UnwrapSchema } from 'elysia'

export const ActionUnassignprivateipaddressesModel = {
  GET_UnassignPrivateIpAddressesQuery: t.Object({
    NetworkInterfaceId: t.String(),
    PrivateIpAddress: t.Optional(t.Array(t.String())),
    Ipv4Prefix: t.Optional(t.Array(t.String())),
    Action: t.Literal('UnassignPrivateIpAddresses'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_UnassignPrivateIpAddressesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UnassignPrivateIpAddressesQuery: t.Object({
    Action: t.Literal('UnassignPrivateIpAddresses'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_UnassignPrivateIpAddressesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUnassignprivateipaddressesModel = {
  [k in keyof typeof ActionUnassignprivateipaddressesModel]: UnwrapSchema<
    (typeof ActionUnassignprivateipaddressesModel)[k]
  >
}
