import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getSessionInfoHandler = new Hono()
  .get(
    '/getSessionInfo',
    sValidator('query', v.partial(v.object({ sessionID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getSessionInfo',
    sValidator('query', v.partial(v.object({ sessionID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
