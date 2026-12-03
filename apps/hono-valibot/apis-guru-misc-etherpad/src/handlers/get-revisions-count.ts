import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getRevisionsCountHandler = new Hono()
  .get(
    '/getRevisionsCount',
    sValidator('query', v.partial(v.object({ padID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getRevisionsCount',
    sValidator('query', v.partial(v.object({ padID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
