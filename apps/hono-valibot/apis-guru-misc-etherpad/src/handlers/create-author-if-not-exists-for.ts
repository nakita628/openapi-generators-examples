import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const createAuthorIfNotExistsForHandler = new Hono()
  .get(
    '/createAuthorIfNotExistsFor',
    sValidator('query', v.partial(v.object({ authorMapper: v.string(), name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createAuthorIfNotExistsFor',
    sValidator('query', v.partial(v.object({ authorMapper: v.string(), name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
