import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventHandler = new Hono()
  .get(
    '/event',
    sValidator('query', type({ 'limit?': 'string', 'offset?': 'string' })),
    sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_id',
    sValidator('param', type({ event_id: 'string' })),
    sValidator('header', type({ 'x-ebay-c-marketplace-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
