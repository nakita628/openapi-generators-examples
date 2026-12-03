import { t, type UnwrapSchema } from 'elysia'

export const AssociatedomainModel = {
  AssociateDomainHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateDomainBody: t.Object({
    FleetArn: t.String({
      minLength: 20,
      maxLength: 2048,
      description: 'The Amazon Resource Name (ARN) of the fleet.',
    }),
    DomainName: t.String({
      pattern: '^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\\.)+[a-zA-Z0-9]+$',
      minLength: 1,
      maxLength: 253,
      description: 'The fully qualified domain name (FQDN).',
    }),
    DisplayName: t.Optional(t.String({ maxLength: 100, description: 'The name to display.' })),
    AcmCertificateArn: t.String({
      pattern: 'arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=/,.@-]+)*',
      description:
        'The ARN of an issued ACM certificate that is valid for the domain being associated.',
    }),
  }),
} as const

export type AssociatedomainModel = {
  [k in keyof typeof AssociatedomainModel]: UnwrapSchema<(typeof AssociatedomainModel)[k]>
}
