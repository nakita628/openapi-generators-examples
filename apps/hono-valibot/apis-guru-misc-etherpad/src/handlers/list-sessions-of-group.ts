import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listSessionsOfGroupHandler = new Hono()
  .get(
    '/listSessionsOfGroup',
    sValidator('query', v.partial(v.object({ groupID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSessionsOfGroup',
    sValidator('query', v.partial(v.object({ groupID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
