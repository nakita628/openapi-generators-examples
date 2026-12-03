import { Hono } from 'hono'
import {
  postMessagesSendHandler,
  postMessagesSendTemplateHandler,
  postMessagesSendMcTemplateHandler,
  postMessagesSearchHandler,
  postMessagesSearchTimeSeriesHandler,
  postMessagesInfoHandler,
  postMessagesContentHandler,
  postMessagesParseHandler,
  postMessagesSendRawHandler,
  postMessagesListScheduledHandler,
  postMessagesCancelScheduledHandler,
  postMessagesRescheduleHandler,
  postMessagesSendSmsHandler,
} from '../routes'

export const messagesHandler = new Hono()
  .post(
    '/messages/send',
    postMessagesSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/send-template',
    postMessagesSendTemplateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/send-mc-template',
    postMessagesSendMcTemplateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/search',
    postMessagesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/search-time-series',
    postMessagesSearchTimeSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/info',
    postMessagesInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/content',
    postMessagesContentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/parse',
    postMessagesParseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/send-raw',
    postMessagesSendRawHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/list-scheduled',
    postMessagesListScheduledHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/cancel-scheduled',
    postMessagesCancelScheduledHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/reschedule',
    postMessagesRescheduleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/send-sms',
    postMessagesSendSmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
