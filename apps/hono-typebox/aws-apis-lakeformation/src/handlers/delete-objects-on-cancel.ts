import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { VirtualObjectSchema } from '../components'

export const deleteObjectsOnCancelHandler = new Hono().post(
  '/DeleteObjectsOnCancel',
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
            'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
        }),
      ),
      DatabaseName: Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'The database that contains the governed table.',
      }),
      TableName: Type.String({
        minLength: 1,
        maxLength: 255,
        description: 'The name of the governed table.',
      }),
      TransactionId: Type.String({
        pattern: '[\\p{L}\\p{N}\\p{P}]*',
        minLength: 1,
        maxLength: 255,
        description: 'ID of the transaction that the writes occur in.',
      }),
      Objects: Type.Array(VirtualObjectSchema, {
        minItems: 1,
        maxItems: 100,
        description:
          'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
