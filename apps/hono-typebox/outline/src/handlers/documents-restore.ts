import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsRestoreHandler = new Hono().post(
  '/documents.restore',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        examples: ['hDYep1TPAM'],
      }),
      collectionId: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Identifier for the collection to restore the document to.',
        }),
      ),
      revisionId: Type.Optional(
        Type.String({ format: 'uuid', description: 'Identifier for the revision to restore to.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
