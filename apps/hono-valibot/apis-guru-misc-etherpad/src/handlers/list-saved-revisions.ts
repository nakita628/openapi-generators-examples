import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listSavedRevisionsHandler = new Hono()
  .get(
    '/listSavedRevisions',
    sValidator('query', v.partial(v.object({ padID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSavedRevisions',
    sValidator('query', v.partial(v.object({ padID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
