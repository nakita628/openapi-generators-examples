import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyvpnconnectionoptionsModel = {
  GET_ModifyVpnConnectionOptionsQuery: t.Object({
    VpnConnectionId: t.String(),
    LocalIpv4NetworkCidr: t.Optional(t.String()),
    RemoteIpv4NetworkCidr: t.Optional(t.String()),
    LocalIpv6NetworkCidr: t.Optional(t.String()),
    RemoteIpv6NetworkCidr: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyVpnConnectionOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVpnConnectionOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVpnConnectionOptionsQuery: t.Object({
    Action: t.Literal('ModifyVpnConnectionOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVpnConnectionOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyvpnconnectionoptionsModel = {
  [k in keyof typeof ActionModifyvpnconnectionoptionsModel]: UnwrapSchema<
    (typeof ActionModifyvpnconnectionoptionsModel)[k]
  >
}
