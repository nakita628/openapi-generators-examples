import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsDocumentsHandler = new Hono().post(
  '/documents.documents',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
