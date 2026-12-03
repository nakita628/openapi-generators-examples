import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getChatHistoryHandler = new Hono()
  .get(
    '/getChatHistory',
    sValidator(
      'query',
      v.partial(v.object({ padID: v.string(), start: v.string(), end: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getChatHistory',
    sValidator(
      'query',
      v.partial(v.object({ padID: v.string(), start: v.string(), end: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
