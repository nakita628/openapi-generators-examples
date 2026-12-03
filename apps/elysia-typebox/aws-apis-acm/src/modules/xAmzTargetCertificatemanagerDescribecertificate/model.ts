import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCertificatemanagerDescribecertificateModel = {
  DescribeCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CertificateManager.DescribeCertificate'),
  }),
} as const

export type XAmzTargetCertificatemanagerDescribecertificateModel = {
  [k in keyof typeof XAmzTargetCertificatemanagerDescribecertificateModel]: UnwrapSchema<
    (typeof XAmzTargetCertificatemanagerDescribecertificateModel)[k]
  >
}
