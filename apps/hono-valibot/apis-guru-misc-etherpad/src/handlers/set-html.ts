import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const setHtmlHandler = new Hono()
  .get(
    '/setHTML',
    sValidator('query', v.partial(v.object({ padID: v.string(), html: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setHTML',
    sValidator('query', v.partial(v.object({ padID: v.string(), html: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
