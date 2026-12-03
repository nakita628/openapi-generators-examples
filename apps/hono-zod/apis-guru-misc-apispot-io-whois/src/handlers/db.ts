import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dbHandler = new Hono().get(
  '/db',
  sValidator('query', z.object({ query: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
