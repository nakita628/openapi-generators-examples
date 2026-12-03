import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono().get(
  '/v1/nutrition',
  sValidator('query', z.object({ query: z.string().min(0).max(1500) })),
  (c) => { throw new Error('Not implemented') },
)
