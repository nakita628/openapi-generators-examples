import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getTextHandler = new Hono()
  .get(
    '/getText',
    sValidator('query', v.partial(v.object({ padID: v.string(), rev: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getText',
    sValidator('query', v.partial(v.object({ padID: v.string(), rev: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
