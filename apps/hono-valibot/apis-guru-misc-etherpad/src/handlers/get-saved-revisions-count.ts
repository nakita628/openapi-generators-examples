import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getSavedRevisionsCountHandler = new Hono()
  .get(
    '/getSavedRevisionsCount',
    sValidator('query', v.partial(v.object({ padID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getSavedRevisionsCount',
    sValidator('query', v.partial(v.object({ padID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
