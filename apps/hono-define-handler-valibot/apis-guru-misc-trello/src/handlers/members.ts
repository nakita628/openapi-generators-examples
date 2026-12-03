import { Hono } from 'hono'
import {
  getMembersIdMemberHandler,
  putMembersIdMemberHandler,
  getMembersIdMemberActionsHandler,
  postMembersIdMemberAvatarHandler,
  putMembersIdMemberAvatarSourceHandler,
  putMembersIdMemberBioHandler,
  getMembersIdMemberBoardBackgroundsHandler,
  postMembersIdMemberBoardBackgroundsHandler,
  getMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler,
  putMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler,
  deleteMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler,
  getMembersIdMemberBoardStarsHandler,
  postMembersIdMemberBoardStarsHandler,
  getMembersIdMemberBoardStarsIdBoardStarHandler,
  putMembersIdMemberBoardStarsIdBoardStarHandler,
  deleteMembersIdMemberBoardStarsIdBoardStarHandler,
  putMembersIdMemberBoardStarsIdBoardStarIdBoardHandler,
  putMembersIdMemberBoardStarsIdBoardStarPosHandler,
  getMembersIdMemberBoardsHandler,
  getMembersIdMemberBoardsFilterHandler,
  getMembersIdMemberBoardsInvitedHandler,
  getMembersIdMemberBoardsInvitedFieldHandler,
  getMembersIdMemberCardsHandler,
  getMembersIdMemberCardsFilterHandler,
  getMembersIdMemberCustomBoardBackgroundsHandler,
  postMembersIdMemberCustomBoardBackgroundsHandler,
  getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler,
  putMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler,
  deleteMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler,
  getMembersIdMemberCustomEmojiHandler,
  postMembersIdMemberCustomEmojiHandler,
  getMembersIdMemberCustomEmojiIdCustomEmojiHandler,
  getMembersIdMemberCustomStickersHandler,
  postMembersIdMemberCustomStickersHandler,
  getMembersIdMemberCustomStickersIdCustomStickerHandler,
  deleteMembersIdMemberCustomStickersIdCustomStickerHandler,
  getMembersIdMemberDeltasHandler,
  putMembersIdMemberFullNameHandler,
  putMembersIdMemberInitialsHandler,
  getMembersIdMemberNotificationsHandler,
  getMembersIdMemberNotificationsFilterHandler,
  postMembersIdMemberOneTimeMessagesDismissedHandler,
  getMembersIdMemberOrganizationsHandler,
  getMembersIdMemberOrganizationsFilterHandler,
  getMembersIdMemberOrganizationsInvitedHandler,
  getMembersIdMemberOrganizationsInvitedFieldHandler,
  putMembersIdMemberPrefsColorBlindHandler,
  putMembersIdMemberPrefsLocaleHandler,
  putMembersIdMemberPrefsMinutesBetweenSummariesHandler,
  getMembersIdMemberSavedSearchesHandler,
  postMembersIdMemberSavedSearchesHandler,
  getMembersIdMemberSavedSearchesIdSavedSearchHandler,
  putMembersIdMemberSavedSearchesIdSavedSearchHandler,
  deleteMembersIdMemberSavedSearchesIdSavedSearchHandler,
  putMembersIdMemberSavedSearchesIdSavedSearchNameHandler,
  putMembersIdMemberSavedSearchesIdSavedSearchPosHandler,
  putMembersIdMemberSavedSearchesIdSavedSearchQueryHandler,
  getMembersIdMemberTokensHandler,
  putMembersIdMemberUsernameHandler,
  getMembersIdMemberFieldHandler,
} from '../routes'

export const membersHandler = new Hono()
  .get(
    '/members/:idMember',
    getMembersIdMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember',
    putMembersIdMemberHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/actions',
    getMembersIdMemberActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:idMember/avatar',
    postMembersIdMemberAvatarHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/avatarSource',
    putMembersIdMemberAvatarSourceHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/bio',
    putMembersIdMemberBioHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/boardBackgrounds',
    getMembersIdMemberBoardBackgroundsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:idMember/boardBackgrounds',
    postMembersIdMemberBoardBackgroundsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    getMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    putMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    deleteMembersIdMemberBoardBackgroundsIdBoardBackgroundHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/members/:idMember/boardStars',
    getMembersIdMemberBoardStarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:idMember/boardStars',
    postMembersIdMemberBoardStarsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/boardStars/:idBoardStar',
    getMembersIdMemberBoardStarsIdBoardStarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar',
    putMembersIdMemberBoardStarsIdBoardStarHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/members/:idMember/boardStars/:idBoardStar',
    deleteMembersIdMemberBoardStarsIdBoardStarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar/idBoard',
    putMembersIdMemberBoardStarsIdBoardStarIdBoardHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar/pos',
    putMembersIdMemberBoardStarsIdBoardStarPosHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/boards',
    getMembersIdMemberBoardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/boards/:filter',
    getMembersIdMemberBoardsFilterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/boardsInvited',
    getMembersIdMemberBoardsInvitedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/boardsInvited/:field',
    getMembersIdMemberBoardsInvitedFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/cards',
    getMembersIdMemberCardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/cards/:filter',
    getMembersIdMemberCardsFilterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/customBoardBackgrounds',
    getMembersIdMemberCustomBoardBackgroundsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:idMember/customBoardBackgrounds',
    postMembersIdMemberCustomBoardBackgroundsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    getMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    putMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    deleteMembersIdMemberCustomBoardBackgroundsIdBoardBackgroundHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/members/:idMember/customEmoji',
    getMembersIdMemberCustomEmojiHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:idMember/customEmoji',
    postMembersIdMemberCustomEmojiHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/customEmoji/:idCustomEmoji',
    getMembersIdMemberCustomEmojiIdCustomEmojiHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/customStickers',
    getMembersIdMemberCustomStickersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:idMember/customStickers',
    postMembersIdMemberCustomStickersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/customStickers/:idCustomSticker',
    getMembersIdMemberCustomStickersIdCustomStickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/members/:idMember/customStickers/:idCustomSticker',
    deleteMembersIdMemberCustomStickersIdCustomStickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/deltas',
    getMembersIdMemberDeltasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/fullName',
    putMembersIdMemberFullNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/initials',
    putMembersIdMemberInitialsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/notifications',
    getMembersIdMemberNotificationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/notifications/:filter',
    getMembersIdMemberNotificationsFilterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:idMember/oneTimeMessagesDismissed',
    postMembersIdMemberOneTimeMessagesDismissedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/organizations',
    getMembersIdMemberOrganizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/organizations/:filter',
    getMembersIdMemberOrganizationsFilterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/organizationsInvited',
    getMembersIdMemberOrganizationsInvitedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/organizationsInvited/:field',
    getMembersIdMemberOrganizationsInvitedFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/prefs/colorBlind',
    putMembersIdMemberPrefsColorBlindHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/prefs/locale',
    putMembersIdMemberPrefsLocaleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/prefs/minutesBetweenSummaries',
    putMembersIdMemberPrefsMinutesBetweenSummariesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/savedSearches',
    getMembersIdMemberSavedSearchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/members/:idMember/savedSearches',
    postMembersIdMemberSavedSearchesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/savedSearches/:idSavedSearch',
    getMembersIdMemberSavedSearchesIdSavedSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch',
    putMembersIdMemberSavedSearchesIdSavedSearchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/members/:idMember/savedSearches/:idSavedSearch',
    deleteMembersIdMemberSavedSearchesIdSavedSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/name',
    putMembersIdMemberSavedSearchesIdSavedSearchNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/pos',
    putMembersIdMemberSavedSearchesIdSavedSearchPosHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/query',
    putMembersIdMemberSavedSearchesIdSavedSearchQueryHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/members/:idMember/tokens',
    getMembersIdMemberTokensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/members/:idMember/username',
    putMembersIdMemberUsernameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/members/:idMember/:field',
    getMembersIdMemberFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
