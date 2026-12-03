import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  MessageSendRequestSchema,
  MessageSearchRequestSchema,
  MessageSyncRequestSchema,
  MessageSyncAckRequestSchema,
  EventAppendRequestSchema,
  EventSyncRequestSchema,
} from '../components'

export const messageHandler = new Hono()
  .post('/message/send', sValidator('json', MessageSendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/message/sendbatch', sValidator('json', type(MessageSendRequestSchema).array()), (c) => { throw new Error('Not implemented') })
  .post('/message/sync', sValidator('json', MessageSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/message/syncack', sValidator('json', MessageSyncAckRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/message', sValidator('json', MessageSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/message/event', sValidator('json', EventAppendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/message/eventsync', sValidator('json', EventSyncRequestSchema), (c) => { throw new Error('Not implemented') })
