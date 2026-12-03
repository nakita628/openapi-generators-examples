import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const appendChatMessageHandler = new Hono()
  .get(
    '/appendChatMessage',
    sValidator(
      'query',
      v.partial(
        v.object({ padID: v.string(), text: v.string(), authorID: v.string(), time: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appendChatMessage',
    sValidator(
      'query',
      v.partial(
        v.object({ padID: v.string(), text: v.string(), authorID: v.string(), time: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
