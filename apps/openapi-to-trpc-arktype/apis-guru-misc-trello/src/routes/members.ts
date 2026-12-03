import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const membersRouter = t.router({
  getMembersIdMember: t.procedure
    .input(
      type({
        idMember: 'string',
        'actions?': 'string',
        'actions_entities?': 'string',
        'actions_display?': 'string',
        'actions_limit?': 'string',
        'action_fields?': 'string',
        'action_since?': 'string',
        'action_before?': 'string',
        'cards?': 'string',
        'card_fields?': 'string',
        'card_members?': 'string',
        'card_member_fields?': 'string',
        'card_attachments?': 'string',
        'card_attachment_fields?': 'string',
        'card_stickers?': 'string',
        'boards?': 'string',
        'board_fields?': 'string',
        'board_actions?': 'string',
        'board_actions_entities?': 'string',
        'board_actions_display?': 'string',
        'board_actions_format?': 'string',
        'board_actions_since?': 'string',
        'board_actions_limit?': 'string',
        'board_action_fields?': 'string',
        'board_lists?': 'string',
        'board_memberships?': 'string',
        'board_organization?': 'string',
        'board_organization_fields?': 'string',
        'boardsInvited?': 'string',
        'boardsInvited_fields?': 'string',
        'boardStars?': 'string',
        'savedSearches?': 'string',
        'organizations?': 'string',
        'organization_fields?': 'string',
        'organization_paid_account?': 'string',
        'organizationsInvited?': 'string',
        'organizationsInvited_fields?': 'string',
        'notifications?': 'string',
        'notifications_entities?': 'string',
        'notifications_display?': 'string',
        'notifications_limit?': 'string',
        'notification_fields?': 'string',
        'notification_memberCreator?': 'string',
        'notification_memberCreator_fields?': 'string',
        'notification_before?': 'string',
        'notification_since?': 'string',
        'tokens?': 'string',
        'paid_account?': 'string',
        'boardBackgrounds?': 'string',
        'customBoardBackgrounds?': 'string',
        'customStickers?': 'string',
        'customEmoji?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMember: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'avatarSource?': type('string').describe('One of: gravatar, none or upload'),
        'bio?': type('string').describe('a string with a length from 0 to 16384'),
        'fullName?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
        'initials?': type('string').describe(
          'A string with a length from 1 to 4.  Cannot begin or end with a space',
        ),
        'prefs/colorBlind?': type('string').describe(' true or false'),
        'prefs/locale?': type('string').describe('a string with a length from 0 to 255'),
        'prefs/minutesBetweenSummaries?': type('string').describe('-1 (disabled), 1 or 60'),
        'username?': type('string').describe(
          'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberActions: t.procedure
    .input(
      type({
        idMember: 'string',
        'entities?': 'string',
        'display?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        'limit?': 'string',
        'format?': 'string',
        'since?': 'string',
        'before?': 'string',
        'page?': 'string',
        'idModels?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        'memberCreator?': 'string',
        'memberCreator_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberAvatar: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'file?': type('string').describe('A file'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberAvatarSource: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: gravatar, none or upload'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBio: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardBackgrounds: t.procedure
    .input(type({ idMember: 'string', 'filter?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberBoardBackgrounds: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'brightness?': type('string').describe('One of: dark, light or unknown'),
        'file?': type('string').describe('A file'),
        'tile?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      type({
        idMember: 'string',
        idBoardBackground: 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      type({
        idMember: 'string',
        idBoardBackground: 'string',
        key: 'string',
        token: 'string',
        'brightness?': type('string').describe('One of: dark, light or unknown'),
        'file?': type('string').describe('A file'),
        'tile?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      type({ idMember: 'string', idBoardBackground: 'string', key: 'string', token: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardStars: t.procedure
    .input(type({ idMember: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberBoardStars: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'idBoard?': type('string').describe('The id of the board to star'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardStarsIdBoardStar: t.procedure
    .input(type({ idMember: 'string', idBoardStar: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardStarsIdBoardStar: t.procedure
    .input(
      type({
        idMember: 'string',
        idBoardStar: 'string',
        key: 'string',
        token: 'string',
        'idBoard?': type('string').describe('The id of the board to star'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberBoardStarsIdBoardStar: t.procedure
    .input(type({ idMember: 'string', idBoardStar: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardStarsIdBoardStarIdBoard: t.procedure
    .input(
      type({
        idMember: 'string',
        idBoardStar: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('An id'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberBoardStarsIdBoardStarPos: t.procedure
    .input(
      type({
        idMember: 'string',
        idBoardStar: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoards: t.procedure
    .input(
      type({
        idMember: 'string',
        'filter?': 'string',
        'fields?': 'string',
        'actions?': 'string',
        'actions_entities?': 'string',
        'actions_limit?': 'string',
        'actions_format?': 'string',
        'actions_since?': 'string',
        'action_fields?': 'string',
        'memberships?': 'string',
        'organization?': 'string',
        'organization_fields?': 'string',
        'lists?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardsFilter: t.procedure
    .input(type({ idMember: 'string', filter: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardsInvited: t.procedure
    .input(type({ idMember: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberBoardsInvitedField: t.procedure
    .input(type({ idMember: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCards: t.procedure
    .input(
      type({
        idMember: 'string',
        'actions?': 'string',
        'attachments?': 'string',
        'attachment_fields?': 'string',
        'stickers?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'checkItemStates?': 'string',
        'checklists?': 'string',
        'limit?': 'string',
        'since?': 'string',
        'before?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCardsFilter: t.procedure
    .input(type({ idMember: 'string', filter: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomBoardBackgrounds: t.procedure
    .input(type({ idMember: 'string', 'filter?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberCustomBoardBackgrounds: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'brightness?': type('string').describe('One of: dark, light or unknown'),
        'file?': type('string').describe('A file'),
        'tile?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      type({
        idMember: 'string',
        idBoardBackground: 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberCustomBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      type({
        idMember: 'string',
        idBoardBackground: 'string',
        key: 'string',
        token: 'string',
        'brightness?': type('string').describe('One of: dark, light or unknown'),
        'file?': type('string').describe('A file'),
        'tile?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberCustomBoardBackgroundsIdBoardBackground: t.procedure
    .input(
      type({ idMember: 'string', idBoardBackground: 'string', key: 'string', token: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomEmoji: t.procedure
    .input(type({ idMember: 'string', 'filter?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberCustomEmoji: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'file?': type('string').describe('A file'),
        'name?': type('string').describe('a string with a length from 2 to 64'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomEmojiIdCustomEmoji: t.procedure
    .input(
      type({
        idMember: 'string',
        idCustomEmoji: 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomStickers: t.procedure
    .input(type({ idMember: 'string', 'filter?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberCustomStickers: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'file?': type('string').describe('A file'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberCustomStickersIdCustomSticker: t.procedure
    .input(
      type({
        idMember: 'string',
        idCustomSticker: 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberCustomStickersIdCustomSticker: t.procedure
    .input(type({ idMember: 'string', idCustomSticker: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberDeltas: t.procedure
    .input(
      type({
        idMember: 'string',
        tags: 'string',
        ixLastUpdate: 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberFullName: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberInitials: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(
          'A string with a length from 1 to 4.  Cannot begin or end with a space',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberNotifications: t.procedure
    .input(
      type({
        idMember: 'string',
        'entities?': 'string',
        'display?': 'string',
        'filter?': 'string',
        'read_filter?': 'string',
        'fields?': 'string',
        'limit?': 'string',
        'page?': 'string',
        'before?': 'string',
        'since?': 'string',
        'memberCreator?': 'string',
        'memberCreator_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberNotificationsFilter: t.procedure
    .input(type({ idMember: 'string', filter: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberOneTimeMessagesDismissed: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('Type of message dismissed'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizations: t.procedure
    .input(
      type({
        idMember: 'string',
        'filter?': 'string',
        'fields?': 'string',
        'paid_account?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizationsFilter: t.procedure
    .input(type({ idMember: 'string', filter: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizationsInvited: t.procedure
    .input(type({ idMember: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberOrganizationsInvitedField: t.procedure
    .input(type({ idMember: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberPrefsColorBlind: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberPrefsLocale: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 0 to 255'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberPrefsMinutesBetweenSummaries: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('-1 (disabled), 1 or 60'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberSavedSearches: t.procedure
    .input(type({ idMember: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdMemberSavedSearches: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'name?': type('string').describe(
          'A non-empty string with at least one non-space character',
        ),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'query?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberSavedSearchesIdSavedSearch: t.procedure
    .input(type({ idMember: 'string', idSavedSearch: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearch: t.procedure
    .input(
      type({
        idMember: 'string',
        idSavedSearch: 'string',
        key: 'string',
        token: 'string',
        'name?': type('string').describe(
          'A non-empty string with at least one non-space character',
        ),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'query?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdMemberSavedSearchesIdSavedSearch: t.procedure
    .input(type({ idMember: 'string', idSavedSearch: 'string', key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearchName: t.procedure
    .input(
      type({
        idMember: 'string',
        idSavedSearch: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(
          'A non-empty string with at least one non-space character',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearchPos: t.procedure
    .input(
      type({
        idMember: 'string',
        idSavedSearch: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberSavedSearchesIdSavedSearchQuery: t.procedure
    .input(
      type({
        idMember: 'string',
        idSavedSearch: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberTokens: t.procedure
    .input(type({ idMember: 'string', 'filter?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdMemberUsername: t.procedure
    .input(
      type({
        idMember: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(
          'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdMemberField: t.procedure
    .input(type({ idMember: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
