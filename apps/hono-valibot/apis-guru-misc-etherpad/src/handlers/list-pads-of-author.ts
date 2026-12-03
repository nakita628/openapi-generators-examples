import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listPadsOfAuthorHandler = new Hono()
  .get(
    '/listPadsOfAuthor',
    sValidator('query', v.partial(v.object({ authorID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listPadsOfAuthor',
    sValidator('query', v.partial(v.object({ authorID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
