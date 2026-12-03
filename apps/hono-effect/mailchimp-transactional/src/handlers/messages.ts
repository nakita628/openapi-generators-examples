import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  MessagesCancelScheduledRequestSchema,
  MessagesContentRequestSchema,
  MessagesInfoRequestSchema,
  MessagesListScheduledRequestSchema,
  MessagesParseRequestSchema,
  MessagesRescheduleRequestSchema,
  MessagesSearchRequestSchema,
  MessagesSearchTimeSeriesRequestSchema,
  MessagesSendMcTemplateRequestSchema,
  MessagesSendRawRequestSchema,
  MessagesSendRequestSchema,
  MessagesSendSmsRequestSchema,
  MessagesSendTemplateRequestSchema,
} from '../components'

export const messagesHandler = new Hono()
  .post(
    '/messages/send',
    sValidator('json', Schema.toStandardSchemaV1(MessagesSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/send-template',
    sValidator('json', Schema.toStandardSchemaV1(MessagesSendTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/send-mc-template',
    sValidator('json', Schema.toStandardSchemaV1(MessagesSendMcTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/search',
    sValidator('json', Schema.toStandardSchemaV1(MessagesSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/search-time-series',
    sValidator('json', Schema.toStandardSchemaV1(MessagesSearchTimeSeriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/info',
    sValidator('json', Schema.toStandardSchemaV1(MessagesInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/content',
    sValidator('json', Schema.toStandardSchemaV1(MessagesContentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/parse',
    sValidator('json', Schema.toStandardSchemaV1(MessagesParseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/send-raw',
    sValidator('json', Schema.toStandardSchemaV1(MessagesSendRawRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/list-scheduled',
    sValidator('json', Schema.toStandardSchemaV1(MessagesListScheduledRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/cancel-scheduled',
    sValidator('json', Schema.toStandardSchemaV1(MessagesCancelScheduledRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/reschedule',
    sValidator('json', Schema.toStandardSchemaV1(MessagesRescheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/send-sms',
    sValidator('json', Schema.toStandardSchemaV1(MessagesSendSmsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
