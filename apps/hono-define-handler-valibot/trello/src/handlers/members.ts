import { Hono } from 'hono'
import {
  getMembersIdHandler,
  putMembersIdHandler,
  getMembersIdFieldHandler,
  getMembersIdActionsHandler,
  getMembersIdBoardBackgroundsHandler,
  postMembersIdBoardBackgroundsHandler,
  getMembersIdBoardBackgroundsIdBackgroundHandler,
  putMembersIdBoardBackgroundsIdBackgroundHandler,
  deleteMembersIdBoardBackgroundsIdBackgroundHandler,
  getMembersIdBoardStarsHandler,
  postMembersIdBoardStarsHandler,
  getMembersIdBoardStarsIdStarHandler,
  putMembersIdBoardStarsIdStarHandler,
  deleteMembersIdBoardStarsIdStarHandler,
  getMembersIdBoardsHandler,
  getMembersIdBoardsInvitedHandler,
  getMembersIdCardsHandler,
  getMembersIdCustomBoardBackgroundsHandler,
  postMembersIdCustomBoardBackgroundsHandler,
  getMembersIdCustomBoardBackgroundsIdBackgroundHandler,
  putMembersIdCustomBoardBackgroundsIdBackgroundHandler,
  deleteMembersIdCustomBoardBackgroundsIdBackgroundHandler,
  getMembersIdCustomEmojiHandler,
  postMembersIdCustomEmojiHandler,
  getMembersIdCustomEmojiIdEmojiHandler,
  getMembersIdCustomStickersHandler,
  postMembersIdCustomStickersHandler,
  getMembersIdCustomStickersIdStickerHandler,
  deleteMembersIdCustomStickersIdStickerHandler,
  getMembersIdNotificationsHandler,
  getMembersIdOrganizationsHandler,
  getMembersIdOrganizationsInvitedHandler,
  getMembersIdSavedSearchesHandler,
  postMembersIdSavedSearchesHandler,
  getMembersIdSavedSearchesIdSearchHandler,
  putMembersIdSavedSearchesIdSearchHandler,
  deleteMembersIdSavedSearchesIdSearchHandler,
  getMembersIdTokensHandler,
  postMembersIdAvatarHandler,
  postMembersIdOneTimeMessagesDismissedHandler,
  getMembersIdNotificationChannelSettingsHandler,
  putMembersIdNotificationChannelSettingsHandler,
  getMembersIdNotificationChannelSettingsChannelHandler,
  putMembersIdNotificationChannelSettingsChannelHandler,
  putMembersIdNotificationChannelSettingsChannelBlockedKeysHandler,
} from '../routes'

export const membersHandler = new Hono()
  .get(
    '/members/:id',
    getMembersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:id',
    putMembersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/:field',
    getMembersIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/actions',
    getMembersIdActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/boardBackgrounds',
    getMembersIdBoardBackgroundsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:id/boardBackgrounds',
    postMembersIdBoardBackgroundsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/boardBackgrounds/:idBackground',
    getMembersIdBoardBackgroundsIdBackgroundHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:id/boardBackgrounds/:idBackground',
    putMembersIdBoardBackgroundsIdBackgroundHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/members/:id/boardBackgrounds/:idBackground',
    deleteMembersIdBoardBackgroundsIdBackgroundHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/boardStars',
    getMembersIdBoardStarsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:id/boardStars',
    postMembersIdBoardStarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/boardStars/:idStar',
    getMembersIdBoardStarsIdStarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:id/boardStars/:idStar',
    putMembersIdBoardStarsIdStarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/members/:id/boardStars/:idStar',
    deleteMembersIdBoardStarsIdStarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/boards',
    getMembersIdBoardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/boardsInvited',
    getMembersIdBoardsInvitedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/cards',
    getMembersIdCardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/customBoardBackgrounds',
    getMembersIdCustomBoardBackgroundsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:id/customBoardBackgrounds',
    postMembersIdCustomBoardBackgroundsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/customBoardBackgrounds/:idBackground',
    getMembersIdCustomBoardBackgroundsIdBackgroundHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:id/customBoardBackgrounds/:idBackground',
    putMembersIdCustomBoardBackgroundsIdBackgroundHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/members/:id/customBoardBackgrounds/:idBackground',
    deleteMembersIdCustomBoardBackgroundsIdBackgroundHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/customEmoji',
    getMembersIdCustomEmojiHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:id/customEmoji',
    postMembersIdCustomEmojiHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/customEmoji/:idEmoji',
    getMembersIdCustomEmojiIdEmojiHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/customStickers',
    getMembersIdCustomStickersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:id/customStickers',
    postMembersIdCustomStickersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/customStickers/:idSticker',
    getMembersIdCustomStickersIdStickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/members/:id/customStickers/:idSticker',
    deleteMembersIdCustomStickersIdStickerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/notifications',
    getMembersIdNotificationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/organizations',
    getMembersIdOrganizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/organizationsInvited',
    getMembersIdOrganizationsInvitedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/savedSearches',
    getMembersIdSavedSearchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:id/savedSearches',
    postMembersIdSavedSearchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/savedSearches/:idSearch',
    getMembersIdSavedSearchesIdSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:id/savedSearches/:idSearch',
    putMembersIdSavedSearchesIdSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/members/:id/savedSearches/:idSearch',
    deleteMembersIdSavedSearchesIdSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/tokens',
    getMembersIdTokensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:id/avatar',
    postMembersIdAvatarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:id/oneTimeMessagesDismissed',
    postMembersIdOneTimeMessagesDismissedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/notificationChannelSettings',
    getMembersIdNotificationChannelSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:id/notificationChannelSettings',
    putMembersIdNotificationChannelSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:id/notificationChannelSettings/:channel',
    getMembersIdNotificationChannelSettingsChannelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel',
    putMembersIdNotificationChannelSettingsChannelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel/:blockedKeys',
    putMembersIdNotificationChannelSettingsChannelBlockedKeysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
