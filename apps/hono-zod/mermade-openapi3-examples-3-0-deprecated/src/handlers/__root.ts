import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rootHandler = new Hono().get(
  '/',
  sValidator('query', z.object({ test: z.string().meta({ deprecated: true }).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
