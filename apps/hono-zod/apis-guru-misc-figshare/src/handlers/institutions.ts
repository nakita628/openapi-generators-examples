import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const institutionsHandler = new Hono().get(
  '/institutions/:institution_string_id/articles/filter-by',
  sValidator('param', z.object({ institution_string_id: z.string() })),
  sValidator('query', z.object({ resource_id: z.string(), filename: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
