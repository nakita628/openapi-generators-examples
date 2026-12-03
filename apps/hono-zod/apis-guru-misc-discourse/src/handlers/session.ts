import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sessionHandler = new Hono().post(
  '/session/forgot_password.json',
  sValidator('json', z.strictObject({ login: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
