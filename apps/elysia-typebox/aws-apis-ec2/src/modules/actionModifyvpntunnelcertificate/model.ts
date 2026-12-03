import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyvpntunnelcertificateModel = {
  GET_ModifyVpnTunnelCertificateQuery: t.Object({
    VpnConnectionId: t.String(),
    VpnTunnelOutsideIpAddress: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyVpnTunnelCertificate'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVpnTunnelCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVpnTunnelCertificateQuery: t.Object({
    Action: t.Literal('ModifyVpnTunnelCertificate'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVpnTunnelCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyvpntunnelcertificateModel = {
  [k in keyof typeof ActionModifyvpntunnelcertificateModel]: UnwrapSchema<
    (typeof ActionModifyvpntunnelcertificateModel)[k]
  >
}
