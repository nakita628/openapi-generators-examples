import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAcmprivatecaDescribecertificateauthorityModel = {
  DescribeCertificateAuthorityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ACMPrivateCA.DescribeCertificateAuthority'),
  }),
} as const

export type XAmzTargetAcmprivatecaDescribecertificateauthorityModel = {
  [k in keyof typeof XAmzTargetAcmprivatecaDescribecertificateauthorityModel]: UnwrapSchema<
    (typeof XAmzTargetAcmprivatecaDescribecertificateauthorityModel)[k]
  >
}
