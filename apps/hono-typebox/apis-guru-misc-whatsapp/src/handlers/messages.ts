import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MarkMessageAsReadRequestBodySchema, SendMessageRequestBodySchema } from '../components'

export const messagesHandler = new Hono()
  .post('/messages', tbValidator('json', SendMessageRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/messages/:MessageID',
    tbValidator('param', Type.Object({ MessageID: Type.String() })),
    tbValidator('json', MarkMessageAsReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
