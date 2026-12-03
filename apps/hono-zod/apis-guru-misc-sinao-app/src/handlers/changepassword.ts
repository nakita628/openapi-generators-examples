import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const changepasswordHandler = new Hono().post(
  '/changepassword',
  sValidator('query', z.object({ forgotten_password_token: z.string(), password: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
