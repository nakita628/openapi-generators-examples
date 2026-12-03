import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sendpasswordHandler = new Hono().post(
  '/sendpassword',
  sValidator('query', v.object({ email: v.pipe(v.string(), v.email()) })),
  (c) => { throw new Error('Not implemented') },
)
