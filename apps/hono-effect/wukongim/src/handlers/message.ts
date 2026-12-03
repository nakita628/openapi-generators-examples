import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  MessageSendRequestSchema,
  MessageSearchRequestSchema,
  MessageSyncRequestSchema,
  MessageSyncAckRequestSchema,
  EventAppendRequestSchema,
  EventSyncRequestSchema,
} from '../components'

export const messageHandler = new Hono()
  .post(
    '/message/send',
    sValidator('json', Schema.toStandardSchemaV1(MessageSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/message/sendbatch',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(MessageSendRequestSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/message/sync',
    sValidator('json', Schema.toStandardSchemaV1(MessageSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/message/syncack',
    sValidator('json', Schema.toStandardSchemaV1(MessageSyncAckRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/message',
    sValidator('json', Schema.toStandardSchemaV1(MessageSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/message/event',
    sValidator('json', Schema.toStandardSchemaV1(EventAppendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/message/eventsync',
    sValidator('json', Schema.toStandardSchemaV1(EventSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
