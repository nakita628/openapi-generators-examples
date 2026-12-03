import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const messagesHandler = new Hono()
  .get('/messages/:messageId', sValidator('param', type({ messageId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/messages/:messageId/decoded',
    sValidator('param', type({ messageId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
