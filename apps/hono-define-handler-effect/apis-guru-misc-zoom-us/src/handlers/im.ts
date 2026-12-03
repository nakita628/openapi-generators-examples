import { Hono } from 'hono'
import {
  postImChatMessagesHandler,
  putImChatMessagesMessageIdHandler,
  deleteImChatMessagesMessageIdHandler,
  getImChatSessionsHandler,
  getImChatSessionsSessionIdHandler,
  getImGroupsHandler,
  postImGroupsHandler,
  getImGroupsGroupIdHandler,
  deleteImGroupsGroupIdHandler,
  patchImGroupsGroupIdHandler,
  getImGroupsGroupIdMembersHandler,
  postImGroupsGroupIdMembersHandler,
  deleteImGroupsGroupIdMembersMemberIdHandler,
  postImUsersMeChatMessagesHandler,
  getImUsersUserIdChatMessagesHandler,
} from '../routes'

export const imHandler = new Hono()
  .post(
    '/im/chat/messages',
    postImChatMessagesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/im/chat/messages/:message_id',
    putImChatMessagesMessageIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/im/chat/messages/:message_id',
    deleteImChatMessagesMessageIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/im/chat/sessions',
    getImChatSessionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/im/chat/sessions/:sessionId',
    getImChatSessionsSessionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/im/groups',
    getImGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/im/groups',
    postImGroupsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/im/groups/:groupId',
    getImGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/im/groups/:groupId',
    deleteImGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/im/groups/:groupId',
    patchImGroupsGroupIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/im/groups/:groupId/members',
    getImGroupsGroupIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/im/groups/:groupId/members',
    postImGroupsGroupIdMembersHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/im/groups/:groupId/members/:memberId',
    deleteImGroupsGroupIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/im/users/me/chat/messages',
    postImUsersMeChatMessagesHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/im/users/:userId/chat/messages',
    getImUsersUserIdChatMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
