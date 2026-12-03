import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const creditHandler = new Hono().get(
  '/credit',
  sValidator('query', z.object({ keyid: z.string(), credit: z.enum(['1', '2']) })),
  (c) => { throw new Error('Not implemented') },
)
