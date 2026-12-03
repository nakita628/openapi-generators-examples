import { t, type UnwrapSchema } from 'elysia'

export const AcceptCertificateTransferModel = {
  AcceptCertificateTransferParams: t.Object({
    certificateId: t.String({ pattern: '(0x)?[a-fA-F0-9]+', minLength: 64, maxLength: 64 }),
  }),
  AcceptCertificateTransferQuery: t.Object({ setAsActive: t.Optional(t.Boolean()) }),
  AcceptCertificateTransferHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AcceptCertificateTransferModel = {
  [k in keyof typeof AcceptCertificateTransferModel]: UnwrapSchema<
    (typeof AcceptCertificateTransferModel)[k]
  >
}
