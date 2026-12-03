import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const messagesHandler = new Hono()
  .get(
    '/messages/:messageId',
    tbValidator('param', Type.Object({ messageId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:messageId/decoded',
    tbValidator('param', Type.Object({ messageId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
