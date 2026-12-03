import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const changepasswordHandler = new Hono().post(
  '/changepassword',
  sValidator('query', v.object({ forgotten_password_token: v.string(), password: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
