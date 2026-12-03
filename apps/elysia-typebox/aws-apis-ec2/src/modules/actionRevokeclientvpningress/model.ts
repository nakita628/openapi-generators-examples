import { t, type UnwrapSchema } from 'elysia'

export const ActionRevokeclientvpningressModel = {
  GET_RevokeClientVpnIngressQuery: t.Object({
    ClientVpnEndpointId: t.String(),
    TargetNetworkCidr: t.String(),
    AccessGroupId: t.Optional(t.String()),
    RevokeAllGroups: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('RevokeClientVpnIngress'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RevokeClientVpnIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RevokeClientVpnIngressQuery: t.Object({
    Action: t.Literal('RevokeClientVpnIngress'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RevokeClientVpnIngressHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRevokeclientvpningressModel = {
  [k in keyof typeof ActionRevokeclientvpningressModel]: UnwrapSchema<
    (typeof ActionRevokeclientvpningressModel)[k]
  >
}
