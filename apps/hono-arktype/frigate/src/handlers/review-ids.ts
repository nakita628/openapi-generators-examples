import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const reviewIdsHandler = new Hono().get(
  '/review_ids',
  sValidator('query', type({ ids: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
