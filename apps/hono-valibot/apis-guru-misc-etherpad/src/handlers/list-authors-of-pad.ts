import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listAuthorsOfPadHandler = new Hono()
  .get(
    '/listAuthorsOfPad',
    sValidator('query', v.partial(v.object({ padID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listAuthorsOfPad',
    sValidator('query', v.partial(v.object({ padID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
