import { t, type UnwrapSchema } from 'elysia'

export const ActionSetipaddresstypeModel = {
  GET_SetIpAddressTypeQuery: t.Object({
    LoadBalancerArn: t.String(),
    IpAddressType: t.UnionEnum(['ipv4', 'dualstack'], { default: undefined }),
    Action: t.Literal('SetIpAddressType'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_SetIpAddressTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetIpAddressTypeQuery: t.Object({
    Action: t.Literal('SetIpAddressType'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_SetIpAddressTypeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetipaddresstypeModel = {
  [k in keyof typeof ActionSetipaddresstypeModel]: UnwrapSchema<
    (typeof ActionSetipaddresstypeModel)[k]
  >
}
