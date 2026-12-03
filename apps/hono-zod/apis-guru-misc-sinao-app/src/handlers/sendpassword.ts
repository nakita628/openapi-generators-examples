import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sendpasswordHandler = new Hono().post(
  '/sendpassword',
  sValidator('query', z.object({ email: z.email() })),
  (c) => { throw new Error('Not implemented') },
)
