import { Hono } from 'hono'
import {
  postConversationsAgentOnlinePingHandler,
  postConversationsMessagesHandler,
  getConversationsMessagesIdHandler,
  putConversationsMessagesIdHandler,
  deleteConversationsMessagesIdHandler,
  postConversationsPushedMessagesHandler,
  getConversationsPushedMessagesIdHandler,
  putConversationsPushedMessagesIdHandler,
  deleteConversationsPushedMessagesIdHandler,
  putConversationsVisitorGroupHandler,
} from '../routes'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/agentOnlinePing',
    postConversationsAgentOnlinePingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/messages',
    postConversationsMessagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/messages/:id',
    getConversationsMessagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/messages/:id',
    putConversationsMessagesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/messages/:id',
    deleteConversationsMessagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/pushedMessages',
    postConversationsPushedMessagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/pushedMessages/:id',
    getConversationsPushedMessagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/pushedMessages/:id',
    putConversationsPushedMessagesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/pushedMessages/:id',
    deleteConversationsPushedMessagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/visitorGroup',
    putConversationsVisitorGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
