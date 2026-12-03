import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const institutionsHandler = new Hono().get(
  '/institutions/:institution_string_id/articles/filter-by',
  sValidator('param', type({ institution_string_id: 'string' })),
  sValidator('query', type({ resource_id: 'string', filename: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
