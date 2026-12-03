import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const basicAuthHandler = new Hono().get(
  '/basic-auth/:user/:passwd',
  sValidator('param', z.object({ user: z.string(), passwd: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
