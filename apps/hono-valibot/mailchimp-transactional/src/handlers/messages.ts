import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
  .post('/messages/send', sValidator('json', MessagesSendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/messages/send-template', sValidator('json', MessagesSendTemplateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/messages/send-mc-template',
    sValidator('json', MessagesSendMcTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/messages/search', sValidator('json', MessagesSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/messages/search-time-series',
    sValidator('json', MessagesSearchTimeSeriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/messages/info', sValidator('json', MessagesInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/messages/content', sValidator('json', MessagesContentRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/messages/parse', sValidator('json', MessagesParseRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/messages/send-raw', sValidator('json', MessagesSendRawRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/messages/list-scheduled',
    sValidator('json', MessagesListScheduledRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/cancel-scheduled',
    sValidator('json', MessagesCancelScheduledRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/messages/reschedule', sValidator('json', MessagesRescheduleRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/messages/send-sms', sValidator('json', MessagesSendSmsRequestSchema), (c) => { throw new Error('Not implemented') })
