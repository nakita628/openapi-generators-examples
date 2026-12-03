import { t, type UnwrapSchema } from 'elysia'

export const ActionGetvpntunnelreplacementstatusModel = {
  GET_GetVpnTunnelReplacementStatusQuery: t.Object({
    VpnConnectionId: t.String(),
    VpnTunnelOutsideIpAddress: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('GetVpnTunnelReplacementStatus'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetVpnTunnelReplacementStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetVpnTunnelReplacementStatusQuery: t.Object({
    Action: t.Literal('GetVpnTunnelReplacementStatus'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetVpnTunnelReplacementStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetvpntunnelreplacementstatusModel = {
  [k in keyof typeof ActionGetvpntunnelreplacementstatusModel]: UnwrapSchema<
    (typeof ActionGetvpntunnelreplacementstatusModel)[k]
  >
}
