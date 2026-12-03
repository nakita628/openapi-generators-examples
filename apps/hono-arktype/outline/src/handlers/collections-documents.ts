import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsDocumentsHandler = new Hono().post(
  '/collections.documents',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the collection.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
