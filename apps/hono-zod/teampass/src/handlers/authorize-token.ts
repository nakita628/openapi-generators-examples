import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authorizeTokenHandler = new Hono().post(
  '/authorizeToken',
  sValidator('json', z.object({ login: z.string(), token: z.string().regex(/^[a-f0-9]{64}$/) })),
  sValidator('form', z.object({ login: z.string(), token: z.string().regex(/^[a-f0-9]{64}$/) })),
  (c) => { throw new Error('Not implemented') },
)
