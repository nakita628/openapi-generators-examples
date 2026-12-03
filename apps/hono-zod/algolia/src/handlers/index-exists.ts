import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const indexExistsHandler = new Hono().get(
  '/indexExists',
  sValidator('query', z.object({ indexName: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
