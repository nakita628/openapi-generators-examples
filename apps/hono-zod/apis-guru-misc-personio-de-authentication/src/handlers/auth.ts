import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authHandler = new Hono().post(
  '/auth',
  sValidator('query', z.object({ client_id: z.string(), client_secret: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
