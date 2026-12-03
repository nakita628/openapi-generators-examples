import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const createGroupIfNotExistsForHandler = new Hono()
  .get(
    '/createGroupIfNotExistsFor',
    sValidator('query', v.partial(v.object({ groupMapper: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createGroupIfNotExistsFor',
    sValidator('query', v.partial(v.object({ groupMapper: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
