import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const associateWebsiteCertificateAuthorityHandler = new Hono().post(
  '/associateWebsiteCertificateAuthority',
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
        description: 'The ARN of the fleet.',
      }),
      Certificate: Type.String({
        pattern:
          '-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
        minLength: 1,
        maxLength: 8192,
        description: 'The root certificate of the CA.',
      }),
      DisplayName: Type.Optional(
        Type.String({ maxLength: 100, description: 'The certificate name to display.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
