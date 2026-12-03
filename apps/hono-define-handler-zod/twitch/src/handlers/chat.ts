import { Hono } from 'hono'
import {
  getChatChattersHandler,
  getChatEmotesHandler,
  getChatEmotesGlobalHandler,
  getChatEmotesSetHandler,
  getChatBadgesHandler,
  getChatBadgesGlobalHandler,
  getChatSettingsHandler,
  patchChatSettingsHandler,
  getChatEmotesUserHandler,
  postChatAnnouncementsHandler,
  postChatShoutoutsHandler,
  postChatMessagesHandler,
  getChatPinsHandler,
  putChatPinsHandler,
  deleteChatPinsHandler,
  patchChatPinsHandler,
  getChatColorHandler,
  putChatColorHandler,
} from '../routes'

export const chatHandler = new Hono()
  .get(
    '/chat/chatters',
    getChatChattersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/emotes',
    getChatEmotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/emotes/global',
    getChatEmotesGlobalHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/emotes/set',
    getChatEmotesSetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/badges',
    getChatBadgesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/badges/global',
    getChatBadgesGlobalHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/settings',
    getChatSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/chat/settings',
    patchChatSettingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/emotes/user',
    getChatEmotesUserHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat/announcements',
    postChatAnnouncementsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat/shoutouts',
    postChatShoutoutsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chat/messages',
    postChatMessagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/pins',
    getChatPinsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/chat/pins',
    putChatPinsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/chat/pins',
    deleteChatPinsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/chat/pins',
    patchChatPinsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chat/color',
    getChatColorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/chat/color',
    putChatColorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
