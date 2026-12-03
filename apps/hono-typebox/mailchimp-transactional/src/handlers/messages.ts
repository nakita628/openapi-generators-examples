import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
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
  .post('/messages/send', tbValidator('json', MessagesSendRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/messages/send-template',
    tbValidator('json', MessagesSendTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/send-mc-template',
    tbValidator('json', MessagesSendMcTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/messages/search', tbValidator('json', MessagesSearchRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/messages/search-time-series',
    tbValidator('json', MessagesSearchTimeSeriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/messages/info', tbValidator('json', MessagesInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/messages/content', tbValidator('json', MessagesContentRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/messages/parse', tbValidator('json', MessagesParseRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/messages/send-raw', tbValidator('json', MessagesSendRawRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/messages/list-scheduled',
    tbValidator('json', MessagesListScheduledRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/cancel-scheduled',
    tbValidator('json', MessagesCancelScheduledRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/messages/reschedule', tbValidator('json', MessagesRescheduleRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/messages/send-sms', tbValidator('json', MessagesSendSmsRequestSchema), (c) => { throw new Error('Not implemented') })
