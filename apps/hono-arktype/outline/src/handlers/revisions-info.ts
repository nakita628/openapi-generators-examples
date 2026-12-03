import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const revisionsInfoHandler = new Hono().post(
  '/revisions.info',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the revision.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
