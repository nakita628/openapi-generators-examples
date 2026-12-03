import { Hono } from 'hono'
import {
  getConversationsHandler,
  getConversationsConversationIdEventsHandler,
  getConversationsConversationIdMembersHandler,
} from '../routes'

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    getConversationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:conversation_id/events',
    getConversationsConversationIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:conversation_id/members',
    getConversationsConversationIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
