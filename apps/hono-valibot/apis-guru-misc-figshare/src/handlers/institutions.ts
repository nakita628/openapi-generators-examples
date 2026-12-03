import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const institutionsHandler = new Hono().get(
  '/institutions/:institution_string_id/articles/filter-by',
  sValidator('param', v.object({ institution_string_id: v.string() })),
  sValidator('query', v.object({ resource_id: v.string(), filename: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
