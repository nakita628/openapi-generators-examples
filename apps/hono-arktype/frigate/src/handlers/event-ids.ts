import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventIdsHandler = new Hono().get(
  '/event_ids',
  sValidator('query', type({ ids: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
