import { t, type UnwrapSchema } from 'elysia'

export const RejectCertificateTransferModel = {
  RejectCertificateTransferParams: t.Object({
    certificateId: t.String({ pattern: '(0x)?[a-fA-F0-9]+', minLength: 64, maxLength: 64 }),
  }),
  RejectCertificateTransferHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RejectCertificateTransferBody: t.Object({
    rejectReason: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        maxLength: 128,
        description: 'The reason the certificate transfer was rejected.',
      }),
    ),
  }),
} as const

export type RejectCertificateTransferModel = {
  [k in keyof typeof RejectCertificateTransferModel]: UnwrapSchema<
    (typeof RejectCertificateTransferModel)[k]
  >
}
