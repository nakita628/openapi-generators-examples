import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listSessionsOfAuthorHandler = new Hono()
  .get(
    '/listSessionsOfAuthor',
    sValidator('query', v.partial(v.object({ authorID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSessionsOfAuthor',
    sValidator('query', v.partial(v.object({ authorID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
