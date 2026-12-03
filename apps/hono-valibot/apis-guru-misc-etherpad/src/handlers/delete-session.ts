import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const deleteSessionHandler = new Hono()
  .get(
    '/deleteSession',
    sValidator('query', v.partial(v.object({ sessionID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deleteSession',
    sValidator('query', v.partial(v.object({ sessionID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
