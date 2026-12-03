import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const responseHeadersHandler = new Hono()
  .get(
    '/response-headers',
    sValidator('query', v.partial(v.object({ freeform: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/response-headers',
    sValidator('query', v.partial(v.object({ freeform: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
