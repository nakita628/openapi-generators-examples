import { t, type UnwrapSchema } from 'elysia'

export const CertificatesModel = {
  ListCertificatesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    marker: t.Optional(t.String({ pattern: '[A-Za-z0-9+/]+={0,2}', maxLength: 1024 })),
    isAscendingOrder: t.Optional(t.Boolean()),
  }),
  ListCertificatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCertificateFromCsrQuery: t.Object({ setAsActive: t.Optional(t.Boolean()) }),
  CreateCertificateFromCsrHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCertificateFromCsrBody: t.Object({
    certificateSigningRequest: t.String({
      pattern: '[\\s\\S]*',
      minLength: 1,
      maxLength: 4096,
      description: 'The certificate signing request (CSR).',
    }),
  }),
  DescribeCertificateParams: t.Object({
    certificateId: t.String({ pattern: '(0x)?[a-fA-F0-9]+', minLength: 64, maxLength: 64 }),
  }),
  DescribeCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteCertificateParams: t.Object({
    certificateId: t.String({ pattern: '(0x)?[a-fA-F0-9]+', minLength: 64, maxLength: 64 }),
  }),
  DeleteCertificateQuery: t.Object({ forceDelete: t.Optional(t.Boolean()) }),
  DeleteCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type CertificatesModel = {
  [k in keyof typeof CertificatesModel]: UnwrapSchema<(typeof CertificatesModel)[k]>
}
