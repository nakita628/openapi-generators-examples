import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const setTextHandler = new Hono()
  .get(
    '/setText',
    sValidator('query', v.partial(v.object({ padID: v.string(), text: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setText',
    sValidator('query', v.partial(v.object({ padID: v.string(), text: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
