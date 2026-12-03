import { t, type UnwrapSchema } from 'elysia'

export const ActionExportclientvpnclientcertificaterevocationlistModel = {
  GET_ExportClientVpnClientCertificateRevocationListQuery: t.Object({
    ClientVpnEndpointId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ExportClientVpnClientCertificateRevocationList'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ExportClientVpnClientCertificateRevocationListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ExportClientVpnClientCertificateRevocationListQuery: t.Object({
    Action: t.Literal('ExportClientVpnClientCertificateRevocationList'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ExportClientVpnClientCertificateRevocationListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionExportclientvpnclientcertificaterevocationlistModel = {
  [k in keyof typeof ActionExportclientvpnclientcertificaterevocationlistModel]: UnwrapSchema<
    (typeof ActionExportclientvpnclientcertificaterevocationlistModel)[k]
  >
}
