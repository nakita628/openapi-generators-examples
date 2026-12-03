import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const starsCreateHandler = new Hono().post(
  '/stars.create',
  tbValidator(
    'json',
    Type.Object({
      documentId: Type.Optional(
        Type.String({
          description:
            'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
        }),
      ),
      collectionId: Type.Optional(Type.String({ format: 'uuid' })),
      index: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
