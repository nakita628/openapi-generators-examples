import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const messagesHandler = new Hono()
  .get('/messages/:messageId', sValidator('param', v.object({ messageId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/messages/:messageId/decoded',
    sValidator('param', v.object({ messageId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
