import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsMoveHandler = new Hono().post(
  '/documents.move',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
      collectionId: Type.Optional(Type.String({ format: 'uuid' })),
      parentDocumentId: Type.Optional(Type.String({ format: 'uuid' })),
      index: Type.Optional(
        Type.Number({ description: 'The position index in the collection structure' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
