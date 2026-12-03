import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersIdentityHandler = new Hono().get(
  '/users.identity',
  sValidator('query', v.partial(v.object({ token: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
