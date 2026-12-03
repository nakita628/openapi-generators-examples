import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteResourcePolicyHandler = new Hono().post(
  '/DeleteResourcePolicy',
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
      PolicyName: Type.String({
        pattern: '[\\w+=,.@-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the resource policy to delete.',
      }),
      PolicyRevisionId: Type.Optional(
        Type.String({
          description:
            'Specifies a specific policy revision to delete. Provide a <code>PolicyRevisionId</code> to ensure an atomic delete operation. If the provided revision id does not match the latest policy revision id, an <code>InvalidPolicyRevisionIdException</code> exception is returned. ',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
