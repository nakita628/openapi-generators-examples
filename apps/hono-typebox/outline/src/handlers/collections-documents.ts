import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsDocumentsHandler = new Hono().post(
  '/collections.documents',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the collection.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
