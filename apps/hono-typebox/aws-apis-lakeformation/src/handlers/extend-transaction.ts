import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const extendTransactionHandler = new Hono().post(
  '/ExtendTransaction',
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
      TransactionId: Type.Optional(
        Type.String({
          pattern: '[\\p{L}\\p{N}\\p{P}]*',
          minLength: 1,
          maxLength: 255,
          description: 'The transaction to extend.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
