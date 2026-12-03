import { t, type UnwrapSchema } from 'elysia'

export const ActionImportclientvpnclientcertificaterevocationlistModel = {
  GET_ImportClientVpnClientCertificateRevocationListQuery: t.Object({
    ClientVpnEndpointId: t.String(),
    CertificateRevocationList: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ImportClientVpnClientCertificateRevocationList'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ImportClientVpnClientCertificateRevocationListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ImportClientVpnClientCertificateRevocationListQuery: t.Object({
    Action: t.Literal('ImportClientVpnClientCertificateRevocationList'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ImportClientVpnClientCertificateRevocationListHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionImportclientvpnclientcertificaterevocationlistModel = {
  [k in keyof typeof ActionImportclientvpnclientcertificaterevocationlistModel]: UnwrapSchema<
    (typeof ActionImportclientvpnclientcertificaterevocationlistModel)[k]
  >
}
