import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MarkMessageAsReadRequestBodySchema, SendMessageRequestBodySchema } from '../components'

export const messagesHandler = new Hono()
  .post('/messages', sValidator('json', SendMessageRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/messages/:MessageID',
    sValidator('param', v.object({ MessageID: v.string() })),
    sValidator('json', MarkMessageAsReadRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
