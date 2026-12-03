import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsDuplicateHandler = new Hono().post(
  '/documents.duplicate',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
      title: Type.Optional(
        Type.String({ maxLength: 100, description: 'New title for the duplicated document' }),
      ),
      recursive: Type.Optional(
        Type.Boolean({ description: 'Whether child documents should also be duplicated' }),
      ),
      publish: Type.Optional(
        Type.Boolean({ description: 'Whether the new document should be published' }),
      ),
      collectionId: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Identifier for the collection the document should be copied to',
        }),
      ),
      parentDocumentId: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Identifier for the parent document the document should be copied to',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
