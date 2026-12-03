import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const batchHandler = new Hono().get(
  '/batch',
  sValidator('query', z.object({ urls: z.string(), key: z.string(), token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
