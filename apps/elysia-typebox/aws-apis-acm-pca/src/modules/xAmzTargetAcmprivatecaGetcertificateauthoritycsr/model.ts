import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAcmprivatecaGetcertificateauthoritycsrModel = {
  GetCertificateAuthorityCsrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('ACMPrivateCA.GetCertificateAuthorityCsr'),
  }),
} as const

export type XAmzTargetAcmprivatecaGetcertificateauthoritycsrModel = {
  [k in keyof typeof XAmzTargetAcmprivatecaGetcertificateauthoritycsrModel]: UnwrapSchema<
    (typeof XAmzTargetAcmprivatecaGetcertificateauthoritycsrModel)[k]
  >
}
