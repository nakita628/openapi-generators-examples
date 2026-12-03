import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const updateResourceHandler = new Hono().post(
  '/UpdateResource',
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
      RoleArn: Type.String({
        pattern: 'arn:aws:iam::[0-9]*:role/.*',
        description: 'The new role to use for the given resource registered in Lake Formation.',
      }),
      ResourceArn: Type.String({ description: 'The resource ARN.' }),
      WithFederation: Type.Optional(
        Type.Boolean({ description: 'Whether or not the resource is a federated resource.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
