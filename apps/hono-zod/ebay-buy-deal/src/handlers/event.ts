import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventHandler = new Hono()
  .get(
    '/event',
    sValidator(
      'query',
      z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event/:event_id',
    sValidator('param', z.object({ event_id: z.string() })),
    sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
