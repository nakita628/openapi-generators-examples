import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsMoveHandler = new Hono().post(
  '/collections.move',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the collection.'),
      index: type('string').describe(
        'The fractional index to move the collection to, used for ordering in the sidebar.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
