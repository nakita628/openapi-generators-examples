import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAcmprivatecaImportcertificateauthoritycertificateModel = {
  ImportCertificateAuthorityCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ACMPrivateCA.ImportCertificateAuthorityCertificate'),
  }),
} as const

export type XAmzTargetAcmprivatecaImportcertificateauthoritycertificateModel = {
  [
    k in keyof typeof XAmzTargetAcmprivatecaImportcertificateauthoritycertificateModel
  ]: UnwrapSchema<(typeof XAmzTargetAcmprivatecaImportcertificateauthoritycertificateModel)[k]>
}
