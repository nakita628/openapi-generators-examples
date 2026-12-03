import { Hono } from 'hono'
import {
  getConversationsHandler,
  putConversationsArchiveAllHandler,
  putConversationsMarkAllReadHandler,
  getConversationsSearchHandler,
  deleteConversationsConversationIdHandler,
  putConversationsConversationIdArchiveHandler,
  putConversationsConversationIdBlockHandler,
  putConversationsConversationIdMarkReadHandler,
  getConversationsConversationIdMessagesHandler,
  postConversationsConversationIdReplyHandler,
  postConversationsConversationIdReportHandler,
  putConversationsConversationIdUnarchiveHandler,
  putConversationsConversationIdUnblockHandler,
} from '../routes'

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    getConversationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/archive-all',
    putConversationsArchiveAllHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/mark-all-read',
    putConversationsMarkAllReadHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/search',
    getConversationsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:conversation_id',
    deleteConversationsConversationIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/:conversation_id/archive',
    putConversationsConversationIdArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/:conversation_id/block',
    putConversationsConversationIdBlockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/:conversation_id/mark-read',
    putConversationsConversationIdMarkReadHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:conversation_id/messages',
    getConversationsConversationIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:conversation_id/reply',
    postConversationsConversationIdReplyHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:conversation_id/report',
    postConversationsConversationIdReportHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/:conversation_id/unarchive',
    putConversationsConversationIdUnarchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/:conversation_id/unblock',
    putConversationsConversationIdUnblockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
