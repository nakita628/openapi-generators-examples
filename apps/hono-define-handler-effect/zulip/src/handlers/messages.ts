import { Hono } from 'hono'
import {
  getMessagesHandler,
  postMessagesHandler,
  getMessagesMessageIdHistoryHandler,
  postMessagesFlagsHandler,
  postMessagesFlagsNarrowHandler,
  postMessagesRenderHandler,
  postMessagesMessageIdReactionsHandler,
  deleteMessagesMessageIdReactionsHandler,
  getMessagesMessageIdReadReceiptsHandler,
  getMessagesMatchesNarrowHandler,
  getMessagesMessageIdHandler,
  deleteMessagesMessageIdHandler,
  patchMessagesMessageIdHandler,
  postMessagesMessageIdReportHandler,
  postMessagesMessageIdTypingHandler,
} from '../routes'

export const messagesHandler = new Hono()
  .get(
    '/messages',
    getMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages',
    postMessagesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/:message_id/history',
    getMessagesMessageIdHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/flags',
    postMessagesFlagsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/flags/narrow',
    postMessagesFlagsNarrowHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/render',
    postMessagesRenderHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/:message_id/reactions',
    postMessagesMessageIdReactionsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/messages/:message_id/reactions',
    deleteMessagesMessageIdReactionsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/:message_id/read_receipts',
    getMessagesMessageIdReadReceiptsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/matches_narrow',
    getMessagesMatchesNarrowHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/messages/:message_id',
    getMessagesMessageIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/messages/:message_id',
    deleteMessagesMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/messages/:message_id',
    patchMessagesMessageIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/:message_id/report',
    postMessagesMessageIdReportHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/messages/:message_id/typing',
    postMessagesMessageIdTypingHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
