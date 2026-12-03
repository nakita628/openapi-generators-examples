import { t, type UnwrapSchema } from 'elysia'

export const DescribewebsitecertificateauthorityModel = {
  DescribeWebsiteCertificateAuthorityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeWebsiteCertificateAuthorityBody: t.Object({
    FleetArn: t.String({ minLength: 20, maxLength: 2048, description: 'The ARN of the fleet.' }),
    WebsiteCaId: t.String({
      minLength: 1,
      maxLength: 256,
      description: 'A unique identifier for the certificate authority.',
    }),
  }),
} as const

export type DescribewebsitecertificateauthorityModel = {
  [k in keyof typeof DescribewebsitecertificateauthorityModel]: UnwrapSchema<
    (typeof DescribewebsitecertificateauthorityModel)[k]
  >
}
