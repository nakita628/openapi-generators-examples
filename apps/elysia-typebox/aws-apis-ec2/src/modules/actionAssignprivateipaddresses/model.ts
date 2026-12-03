import { t, type UnwrapSchema } from 'elysia'

export const ActionAssignprivateipaddressesModel = {
  GET_AssignPrivateIpAddressesQuery: t.Object({
    AllowReassignment: t.Optional(t.Boolean()),
    NetworkInterfaceId: t.String(),
    PrivateIpAddress: t.Optional(t.Array(t.String())),
    SecondaryPrivateIpAddressCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Ipv4Prefix: t.Optional(t.Array(t.String())),
    Ipv4PrefixCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('AssignPrivateIpAddresses'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AssignPrivateIpAddressesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssignPrivateIpAddressesQuery: t.Object({
    Action: t.Literal('AssignPrivateIpAddresses'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AssignPrivateIpAddressesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssignprivateipaddressesModel = {
  [k in keyof typeof ActionAssignprivateipaddressesModel]: UnwrapSchema<
    (typeof ActionAssignprivateipaddressesModel)[k]
  >
}
