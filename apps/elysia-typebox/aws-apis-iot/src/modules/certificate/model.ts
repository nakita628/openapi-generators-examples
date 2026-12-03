import { t, type UnwrapSchema } from 'elysia'

export const CertificateModel = {
  RegisterCertificateQuery: t.Object({ setAsActive: t.Optional(t.Boolean()) }),
  RegisterCertificateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterCertificateBody: t.Object({
    certificatePem: t.String({
      pattern: '[\\s\\S]*',
      minLength: 1,
      maxLength: 65536,
      description: 'The PEM of a certificate.',
    }),
    caCertificatePem: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 1,
        maxLength: 65536,
        description: 'The PEM of a certificate.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'ACTIVE',
          'INACTIVE',
          'REVOKED',
          'PENDING_TRANSFER',
          'REGISTER_INACTIVE',
          'PENDING_ACTIVATION',
        ],
        {
          description:
            'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
          default: undefined,
        },
      ),
    ),
  }),
  RegisterCertificateWithoutCAHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterCertificateWithoutCABody: t.Object({
    certificatePem: t.String({
      pattern: '[\\s\\S]*',
      minLength: 1,
      maxLength: 65536,
      description: 'The PEM of a certificate.',
    }),
    status: t.Optional(
      t.UnionEnum(
        [
          'ACTIVE',
          'INACTIVE',
          'REVOKED',
          'PENDING_TRANSFER',
          'REGISTER_INACTIVE',
          'PENDING_ACTIVATION',
        ],
        { description: 'The status of the register certificate request.', default: undefined },
      ),
    ),
  }),
} as const

export type CertificateModel = {
  [k in keyof typeof CertificateModel]: UnwrapSchema<(typeof CertificateModel)[k]>
}
