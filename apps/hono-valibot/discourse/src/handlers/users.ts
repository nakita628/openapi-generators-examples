import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono().put(
  '/users/password-reset/:token.json',
  sValidator('param', v.object({ token: v.string() })),
  sValidator('json', v.strictObject({ username: v.string(), password: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
