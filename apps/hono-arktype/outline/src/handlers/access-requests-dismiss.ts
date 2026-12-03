import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accessRequestsDismissHandler = new Hono().post(
  '/accessRequests.dismiss',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the access request.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
