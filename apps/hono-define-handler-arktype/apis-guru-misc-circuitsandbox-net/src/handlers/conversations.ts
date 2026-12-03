import { Hono } from 'hono'
import {
  getConversationsHandler,
  getConversationsByIdsHandler,
  getConversationsCommunityHandler,
  postConversationsCommunityHandler,
  putConversationsCommunityConvIdHandler,
  postConversationsCommunityConvIdJoinHandler,
  postConversationsCommunityConvIdParticipantsHandler,
  deleteConversationsCommunityConvIdParticipantsHandler,
  getConversationsConversationdetailsHandler,
  getConversationsDirectHandler,
  postConversationsDirectHandler,
  getConversationsFavoriteHandler,
  postConversationsGroupHandler,
  putConversationsGroupConvIdHandler,
  postConversationsGroupConvIdParticipantsHandler,
  deleteConversationsGroupConvIdParticipantsHandler,
  getConversationsLabelLabelIdHandler,
  getConversationsMessagesFlagHandler,
  getConversationsMessagesItemIdHandler,
  postConversationsModerateConvIdHandler,
  getConversationsResolveinvitetokenHandler,
  getConversationsSearchHandler,
  postConversationsUnmoderateConvIdHandler,
  getConversationsConvIdHandler,
  postConversationsConvIdArchiveHandler,
  deleteConversationsConvIdArchiveHandler,
  getConversationsConvIdConversationdetailsHandler,
  postConversationsConvIdFavoriteHandler,
  deleteConversationsConvIdFavoriteHandler,
  getConversationsConvIdItemsHandler,
  postConversationsConvIdLabelHandler,
  deleteConversationsConvIdLabelLabelIdHandler,
  postConversationsConvIdMessagesHandler,
  getConversationsConvIdMessagesFlagHandler,
  putConversationsConvIdMessagesItemIdHandler,
  postConversationsConvIdMessagesItemIdHandler,
  deleteConversationsConvIdMessagesItemIdHandler,
  postConversationsConvIdMessagesItemIdFlagHandler,
  deleteConversationsConvIdMessagesItemIdFlagHandler,
  postConversationsConvIdMessagesItemIdLikeHandler,
  deleteConversationsConvIdMessagesItemIdLikeHandler,
  postConversationsConvIdModeratorsHandler,
  deleteConversationsConvIdModeratorsHandler,
  getConversationsConvIdParticipantsHandler,
  getConversationsConvIdPinsHandler,
  postConversationsConvIdPinsItemIdHandler,
  deleteConversationsConvIdPinsItemIdHandler,
} from '../routes'

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    getConversationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/byIds',
    getConversationsByIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/community',
    getConversationsCommunityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/community',
    postConversationsCommunityHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/community/:convId',
    putConversationsCommunityConvIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/community/:convId/join',
    postConversationsCommunityConvIdJoinHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/community/:convId/participants',
    postConversationsCommunityConvIdParticipantsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/community/:convId/participants',
    deleteConversationsCommunityConvIdParticipantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/conversationdetails',
    getConversationsConversationdetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/direct',
    getConversationsDirectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/direct',
    postConversationsDirectHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/favorite',
    getConversationsFavoriteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/group',
    postConversationsGroupHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/group/:convId',
    putConversationsGroupConvIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/group/:convId/participants',
    postConversationsGroupConvIdParticipantsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/group/:convId/participants',
    deleteConversationsGroupConvIdParticipantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/label/:labelId',
    getConversationsLabelLabelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/messages/flag',
    getConversationsMessagesFlagHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/messages/:itemId',
    getConversationsMessagesItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/moderate/:convId',
    postConversationsModerateConvIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/resolveinvitetoken',
    getConversationsResolveinvitetokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/search',
    getConversationsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/unmoderate/:convId',
    postConversationsUnmoderateConvIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:convId',
    getConversationsConvIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:convId/archive',
    postConversationsConvIdArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:convId/archive',
    deleteConversationsConvIdArchiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:convId/conversationdetails',
    getConversationsConvIdConversationdetailsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:convId/favorite',
    postConversationsConvIdFavoriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:convId/favorite',
    deleteConversationsConvIdFavoriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:convId/items',
    getConversationsConvIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:convId/label',
    postConversationsConvIdLabelHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:convId/label/:labelId',
    deleteConversationsConvIdLabelLabelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:convId/messages',
    postConversationsConvIdMessagesHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:convId/messages/flag',
    getConversationsConvIdMessagesFlagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/:convId/messages/:itemId',
    putConversationsConvIdMessagesItemIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:convId/messages/:itemId',
    postConversationsConvIdMessagesItemIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:convId/messages/:itemId',
    deleteConversationsConvIdMessagesItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:convId/messages/:itemId/flag',
    postConversationsConvIdMessagesItemIdFlagHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:convId/messages/:itemId/flag',
    deleteConversationsConvIdMessagesItemIdFlagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:convId/messages/:itemId/like',
    postConversationsConvIdMessagesItemIdLikeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:convId/messages/:itemId/like',
    deleteConversationsConvIdMessagesItemIdLikeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:convId/moderators',
    postConversationsConvIdModeratorsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:convId/moderators',
    deleteConversationsConvIdModeratorsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:convId/participants',
    getConversationsConvIdParticipantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:convId/pins',
    getConversationsConvIdPinsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:convId/pins/:itemId',
    postConversationsConvIdPinsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:convId/pins/:itemId',
    deleteConversationsConvIdPinsItemIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
