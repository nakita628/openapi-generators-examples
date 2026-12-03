import { t, type UnwrapSchema } from 'elysia'

export const ActionAuthorizeclientvpningressModel = {
  GET_AuthorizeClientVpnIngressQuery: t.Object({
    ClientVpnEndpointId: t.String(),
    TargetNetworkCidr: t.String(),
    AccessGroupId: t.Optional(t.String()),
    AuthorizeAllGroups: t.Optional(t.Boolean()),
    Description: t.Optional(t.String()),
    ClientToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('AuthorizeClientVpnIngress'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_AuthorizeClientVpnIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AuthorizeClientVpnIngressQuery: t.Object({
    Action: t.Literal('AuthorizeClientVpnIngress'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_AuthorizeClientVpnIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAuthorizeclientvpningressModel = {
  [k in keyof typeof ActionAuthorizeclientvpningressModel]: UnwrapSchema<
    (typeof ActionAuthorizeclientvpningressModel)[k]
  >
}
