import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono().put(
  '/users/password-reset/:token.json',
  sValidator('param', z.object({ token: z.string() })),
  sValidator('json', z.strictObject({ password: z.string(), username: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
