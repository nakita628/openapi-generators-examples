import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  MessageSendRequestSchema,
  MessageSearchRequestSchema,
  MessageSyncRequestSchema,
  MessageSyncAckRequestSchema,
  EventAppendRequestSchema,
  EventSyncRequestSchema,
} from '../components'

export const messageHandler = new Hono()
  .post('/message/send', tbValidator('json', MessageSendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/message/sendbatch', tbValidator('json', Type.Array(MessageSendRequestSchema)), (c) => { throw new Error('Not implemented') })
  .post('/message/sync', tbValidator('json', MessageSyncRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/message/syncack', tbValidator('json', MessageSyncAckRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/message', tbValidator('json', MessageSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/message/event', tbValidator('json', EventAppendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/message/eventsync', tbValidator('json', EventSyncRequestSchema), (c) => { throw new Error('Not implemented') })
