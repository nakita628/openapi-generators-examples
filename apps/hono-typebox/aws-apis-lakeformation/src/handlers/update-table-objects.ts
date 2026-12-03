import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { WriteOperationSchema } from '../components'

export const updateTableObjectsHandler = new Hono().post(
  '/UpdateTableObjects',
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
      CatalogId: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 255,
          description:
            'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
        }),
      ),
      DatabaseName: Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'The database containing the governed table to update.',
      }),
      TableName: Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'The governed table to update.',
      }),
      TransactionId: Type.Optional(
        Type.String({
          pattern: '[\\p{L}\\p{N}\\p{P}]*',
          minLength: 1,
          maxLength: 255,
          description: 'The transaction at which to do the write.',
        }),
      ),
      WriteOperations: Type.Array(WriteOperationSchema, {
        minItems: 1,
        maxItems: 100,
        description:
          'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
