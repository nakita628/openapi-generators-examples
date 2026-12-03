import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const associateDomainHandler = new Hono().post(
  '/associateDomain',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      FleetArn: Type.String({
        minLength: 20,
        maxLength: 2048,
        description: 'The Amazon Resource Name (ARN) of the fleet.',
      }),
      DomainName: Type.String({
        pattern: '^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\\.)+[a-zA-Z0-9]+$',
        minLength: 1,
        maxLength: 253,
        description: 'The fully qualified domain name (FQDN).',
      }),
      DisplayName: Type.Optional(
        Type.String({ maxLength: 100, description: 'The name to display.' }),
      ),
      AcmCertificateArn: Type.String({
        pattern:
          'arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=/,.@-]+)*',
        description:
          'The ARN of an issued ACM certificate that is valid for the domain being associated.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
