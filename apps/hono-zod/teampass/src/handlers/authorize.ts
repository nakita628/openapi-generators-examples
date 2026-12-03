import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authorizeHandler = new Hono().post(
  '/authorize',
  sValidator('json', z.object({ login: z.string(), password: z.string(), apikey: z.string() })),
  sValidator('form', z.object({ login: z.string(), password: z.string(), apikey: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
