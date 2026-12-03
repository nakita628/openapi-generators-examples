import { t, type UnwrapSchema } from 'elysia'

export const AssociatewebsitecertificateauthorityModel = {
  AssociateWebsiteCertificateAuthorityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateWebsiteCertificateAuthorityBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
    Certificate: t.String({
      pattern:
        '-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
      minLength: 1,
      maxLength: 8192,
      description: 'The root certificate of the CA.',
    }),
    DisplayName: t.Optional(
      t.String({ maxLength: 100, description: 'The certificate name to display.' }),
    ),
  }),
} as const

export type AssociatewebsitecertificateauthorityModel = {
  [k in keyof typeof AssociatewebsitecertificateauthorityModel]: UnwrapSchema<
    (typeof AssociatewebsitecertificateauthorityModel)[k]
  >
}
