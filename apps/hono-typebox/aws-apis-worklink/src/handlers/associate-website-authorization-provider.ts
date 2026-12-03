import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const associateWebsiteAuthorizationProviderHandler = new Hono().post(
  '/associateWebsiteAuthorizationProvider',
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
      AuthorizationProviderType: Type.Literal('SAML', {
        description: 'The authorization provider type.',
      }),
      DomainName: Type.Optional(
        Type.String({
          pattern: '^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\\.)+[a-zA-Z0-9]+$',
          minLength: 1,
          maxLength: 253,
          description:
            'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
