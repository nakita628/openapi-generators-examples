import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetCertificatemanagerListcertificatesModel = {
  ListCertificatesQuery: t.Object({
    MaxItems: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListCertificatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('CertificateManager.ListCertificates'),
  }),
} as const

export type XAmzTargetCertificatemanagerListcertificatesModel = {
  [k in keyof typeof XAmzTargetCertificatemanagerListcertificatesModel]: UnwrapSchema<
    (typeof XAmzTargetCertificatemanagerListcertificatesModel)[k]
  >
}
