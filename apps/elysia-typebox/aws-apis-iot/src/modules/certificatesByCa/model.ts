import { t, type UnwrapSchema } from 'elysia'

export const CertificatesByCaModel = {
  ListCertificatesByCAParams: t.Object({
    caCertificateId: t.String({ pattern: '(0x)?[a-fA-F0-9]+', minLength: 64, maxLength: 64 }),
  }),
  ListCertificatesByCAQuery: t.Object({
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    marker: t.Optional(t.String({ pattern: '[A-Za-z0-9+/]+={0,2}', maxLength: 1024 })),
    isAscendingOrder: t.Optional(t.Boolean()),
  }),
  ListCertificatesByCAHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type CertificatesByCaModel = {
  [k in keyof typeof CertificatesByCaModel]: UnwrapSchema<(typeof CertificatesByCaModel)[k]>
}
