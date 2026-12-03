import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsHandler = new Hono().get(
  '/collections',
  sValidator('query', z.object({ test: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
