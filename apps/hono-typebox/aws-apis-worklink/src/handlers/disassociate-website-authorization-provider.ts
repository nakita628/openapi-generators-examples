import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const disassociateWebsiteAuthorizationProviderHandler = new Hono().post(
  '/disassociateWebsiteAuthorizationProvider',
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
      AuthorizationProviderId: Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'A unique identifier for the authorization provider.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
