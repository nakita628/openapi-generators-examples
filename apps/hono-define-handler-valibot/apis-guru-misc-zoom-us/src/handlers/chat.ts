import { Hono } from 'hono'
import {
  getChatChannelsChannelIdHandler,
  deleteChatChannelsChannelIdHandler,
  patchChatChannelsChannelIdHandler,
  postChatChannelsChannelIdMembersMeHandler,
  deleteChatChannelsChannelIdMembersMeHandler,
  deleteChatChannelsChannelIdMembersMemberIdHandler,
  getChatUsersMeContactsHandler,
  getChatUsersMeContactsContactIdHandler,
  getChatUsersUserIdChannelsHandler,
  postChatUsersUserIdChannelsHandler,
  getChatUsersUserIdChannelsChannelIdHandler,
  deleteChatUsersUserIdChannelsChannelIdHandler,
  patchChatUsersUserIdChannelsChannelIdHandler,
  getChatUsersUserIdChannelsChannelIdMembersHandler,
  postChatUsersUserIdChannelsChannelIdMembersHandler,
  deleteChatUsersUserIdChannelsChannelIdMembersMemberIdHandler,
  getChatUsersUserIdMessagesHandler,
  postChatUsersUserIdMessagesHandler,
  putChatUsersUserIdMessagesMessageIdHandler,
  deleteChatUsersUserIdMessagesMessageIdHandler,
} from '../routes'

export const chatHandler = new Hono()
  .get(
    '/chat/channels/:channelId',
    getChatChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/chat/channels/:channelId',
    deleteChatChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/chat/channels/:channelId',
    patchChatChannelsChannelIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat/channels/:channelId/members/me',
    postChatChannelsChannelIdMembersMeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/chat/channels/:channelId/members/me',
    deleteChatChannelsChannelIdMembersMeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/chat/channels/:channelId/members/:memberId',
    deleteChatChannelsChannelIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/users/me/contacts',
    getChatUsersMeContactsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/users/me/contacts/:contactId',
    getChatUsersMeContactsContactIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/users/:userId/channels',
    getChatUsersUserIdChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat/users/:userId/channels',
    postChatUsersUserIdChannelsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/users/:userId/channels/:channelId',
    getChatUsersUserIdChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/chat/users/:userId/channels/:channelId',
    deleteChatUsersUserIdChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/chat/users/:userId/channels/:channelId',
    patchChatUsersUserIdChannelsChannelIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/users/:userId/channels/:channelId/members',
    getChatUsersUserIdChannelsChannelIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat/users/:userId/channels/:channelId/members',
    postChatUsersUserIdChannelsChannelIdMembersHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/chat/users/:userId/channels/:channelId/members/:memberId',
    deleteChatUsersUserIdChannelsChannelIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/users/:userId/messages',
    getChatUsersUserIdMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat/users/:userId/messages',
    postChatUsersUserIdMessagesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/chat/users/:userId/messages/:messageId',
    putChatUsersUserIdMessagesMessageIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/chat/users/:userId/messages/:messageId',
    deleteChatUsersUserIdMessagesMessageIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
