import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const interferenceHandler = new Hono().get(
  '/interference',
  sValidator('query', z.object({ network: z.string(), name: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
