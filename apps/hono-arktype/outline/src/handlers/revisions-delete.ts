import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const revisionsDeleteHandler = new Hono().post(
  '/revisions.delete',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the revision.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
