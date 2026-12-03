import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletevpnconnectionModel = {
  GET_DeleteVpnConnectionQuery: t.Object({
    VpnConnectionId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteVpnConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteVpnConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteVpnConnectionQuery: t.Object({
    Action: t.Literal('DeleteVpnConnection'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteVpnConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletevpnconnectionModel = {
  [k in keyof typeof ActionDeletevpnconnectionModel]: UnwrapSchema<
    (typeof ActionDeletevpnconnectionModel)[k]
  >
}
