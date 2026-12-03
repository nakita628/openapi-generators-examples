import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const messagesHandler = new Hono()
  .get('/messages/:messageId', sValidator('param', z.object({ messageId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/messages/:messageId/decoded',
    sValidator('param', z.object({ messageId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
