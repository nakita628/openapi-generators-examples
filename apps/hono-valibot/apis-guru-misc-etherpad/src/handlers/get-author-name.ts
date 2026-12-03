import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getAuthorNameHandler = new Hono()
  .get(
    '/getAuthorName',
    sValidator('query', v.partial(v.object({ authorID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getAuthorName',
    sValidator('query', v.partial(v.object({ authorID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
