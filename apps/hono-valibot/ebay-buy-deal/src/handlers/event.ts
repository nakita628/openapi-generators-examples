import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const eventHandler = new Hono()
  .get(
    '/event',
    sValidator('query', v.partial(v.object({ limit: v.string(), offset: v.string() }))),
    sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_id',
    sValidator('param', v.object({ event_id: v.string() })),
    sValidator('header', v.object({ 'x-ebay-c-marketplace-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
