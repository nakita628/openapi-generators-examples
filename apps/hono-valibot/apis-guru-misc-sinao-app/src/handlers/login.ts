import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const loginHandler = new Hono().post(
  '/login',
  sValidator('query', v.object({ email: v.pipe(v.string(), v.email()), password: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
