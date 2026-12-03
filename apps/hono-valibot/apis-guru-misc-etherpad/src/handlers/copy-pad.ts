import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const copyPadHandler = new Hono()
  .get(
    '/copyPad',
    sValidator(
      'query',
      v.partial(v.object({ sourceID: v.string(), destinationID: v.string(), force: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/copyPad',
    sValidator(
      'query',
      v.partial(v.object({ sourceID: v.string(), destinationID: v.string(), force: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
