import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const createSessionHandler = new Hono()
  .get(
    '/createSession',
    sValidator(
      'query',
      v.partial(v.object({ groupID: v.string(), authorID: v.string(), validUntil: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createSession',
    sValidator(
      'query',
      v.partial(v.object({ groupID: v.string(), authorID: v.string(), validUntil: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
