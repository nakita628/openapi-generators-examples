import { Hono } from 'hono'
import {
  getConversationsHandler,
  postConversationsHandler,
  getConversationsConversationIdHandler,
  putConversationsConversationIdHandler,
  deleteConversationsConversationIdHandler,
  getConversationsConversationIdEventsHandler,
  postConversationsConversationIdEventsHandler,
  getConversationsConversationIdEventsEventIdHandler,
  deleteConversationsConversationIdEventsEventIdHandler,
  getConversationsConversationIdMembersHandler,
  postConversationsConversationIdMembersHandler,
  getConversationsConversationIdMembersMemberIdHandler,
  putConversationsConversationIdMembersMemberIdHandler,
  deleteConversationsConversationIdMembersMemberIdHandler,
  putConversationsConversationIdRecordHandler,
} from '../routes'

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    getConversationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations',
    postConversationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:conversation_id',
    getConversationsConversationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/:conversation_id',
    putConversationsConversationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:conversation_id',
    deleteConversationsConversationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:conversation_id/events',
    getConversationsConversationIdEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:conversation_id/events',
    postConversationsConversationIdEventsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:conversation_id/events/:event_id',
    getConversationsConversationIdEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:conversation_id/events/:event_id',
    deleteConversationsConversationIdEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:conversation_id/members',
    getConversationsConversationIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:conversation_id/members',
    postConversationsConversationIdMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:conversation_id/members/:member_id',
    getConversationsConversationIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/:conversation_id/members/:member_id',
    putConversationsConversationIdMembersMemberIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:conversation_id/members/:member_id',
    deleteConversationsConversationIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/:conversation_id/record',
    putConversationsConversationIdRecordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
