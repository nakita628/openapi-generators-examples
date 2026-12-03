import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const movePadHandler = new Hono()
  .get(
    '/movePad',
    sValidator(
      'query',
      v.partial(v.object({ sourceID: v.string(), destinationID: v.string(), force: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/movePad',
    sValidator(
      'query',
      v.partial(v.object({ sourceID: v.string(), destinationID: v.string(), force: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
