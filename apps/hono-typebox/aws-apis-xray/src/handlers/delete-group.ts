import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteGroupHandler = new Hono().post(
  '/DeleteGroup',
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
      GroupName: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 32,
          description: 'The case-sensitive name of the group.',
        }),
      ),
      GroupARN: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 400,
          description: 'The ARN of the group that was generated on creation.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
