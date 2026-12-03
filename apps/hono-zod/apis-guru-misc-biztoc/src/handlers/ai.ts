import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const aiHandler = new Hono().get(
  '/ai/news',
  sValidator('query', z.object({ query: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
