import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authHandler = new Hono().post(
  '/auth',
  sValidator('query', v.object({ client_id: v.string(), client_secret: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
