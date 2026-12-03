import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsInfoHandler = new Hono().post(
  '/collections.info',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the collection.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
