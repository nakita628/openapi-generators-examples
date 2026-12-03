import { t, type UnwrapSchema } from 'elysia'

export const ActionReplacevpntunnelModel = {
  GET_ReplaceVpnTunnelQuery: t.Object({
    VpnConnectionId: t.String(),
    VpnTunnelOutsideIpAddress: t.String(),
    ApplyPendingMaintenance: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ReplaceVpnTunnel'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ReplaceVpnTunnelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ReplaceVpnTunnelQuery: t.Object({
    Action: t.Literal('ReplaceVpnTunnel'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ReplaceVpnTunnelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionReplacevpntunnelModel = {
  [k in keyof typeof ActionReplacevpntunnelModel]: UnwrapSchema<
    (typeof ActionReplacevpntunnelModel)[k]
  >
}
