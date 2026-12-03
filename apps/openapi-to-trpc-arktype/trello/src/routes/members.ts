import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BlockedKeySchema,
  BoardBackgroundSchema,
  BoardFieldsSchema,
  BoardSchema,
  BoardStarsSchema,
  CardSchema,
  ChannelSchema,
  CustomEmojiSchema,
  CustomStickerSchema,
  MemberFieldsSchema,
  MemberSchema,
  NotificationChannelSettingsSchema,
  NotificationSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PosStringOrNumberSchema,
  SavedSearchSchema,
  TokenSchema,
  TrelloIDSchema,
} from '../components'

const t = initTRPC.create()

export const membersRouter = t.router({
  getMembersId: t.procedure
    .input(
      type({
        id: type(TrelloIDSchema).or('string'),
        'actions?': 'string',
        'boards?': 'string',
        'boardBackgrounds?': "'all' | 'custom' | 'default' | 'none' | 'premium'",
        'boardsInvited?':
          "'closed' | 'members' | 'open' | 'organization' | 'pinned' | 'public' | 'starred' | 'unpinned'",
        'boardsInvited_fields?': BoardFieldsSchema,
        'boardStars?': 'boolean',
        'cards?': 'string',
        'customBoardBackgrounds?': "'all' | 'none'",
        'customEmoji?': "'all' | 'none'",
        'customStickers?': "'all' | 'none'",
        'fields?': MemberFieldsSchema,
        'notifications?': 'string',
        'organizations?': "'all' | 'members' | 'none' | 'public'",
        'organization_fields?': OrganizationFieldsSchema,
        'organization_paid_account?': 'boolean',
        'organizationsInvited?': "'all' | 'members' | 'none' | 'public'",
        'organizationsInvited_fields?': OrganizationFieldsSchema,
        'paid_account?': 'boolean',
        'savedSearches?': 'boolean',
        'tokens?': "'all' | 'none'",
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersId: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'fullName?': 'string',
        'initials?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters')),
        'username?': 'string',
        'bio?': 'string',
        'avatarSource?': "'gravatar' | 'none' | 'upload'",
        'prefs/colorBlind?': 'boolean',
        'prefs/locale?': 'string',
        'prefs/minutesBetweenSummaries?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdField: t.procedure
    .input(type({ id: TrelloIDSchema, field: MemberFieldsSchema }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdActions: t.procedure
    .input(type({ id: TrelloIDSchema, 'filter?': 'string' }))
    .output(type(MemberSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardBackgrounds: t.procedure
    .input(
      type({ id: TrelloIDSchema, 'filter?': "'all' | 'custom' | 'default' | 'none' | 'premium'" }),
    )
    .output(type(BoardBackgroundSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdBoardBackgrounds: t.procedure
    .input(type({ id: TrelloIDSchema, file: 'File' }))
    .output(type(BoardBackgroundSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardBackgroundsIdBackground: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        idBackground: TrelloIDSchema,
        'fields?': "'all' | 'brightness' | 'fullSizeUrl' | 'scaled' | 'tile'",
      }),
    )
    .output(BoardBackgroundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdBoardBackgroundsIdBackground: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        idBackground: TrelloIDSchema,
        'brightness?': "'dark' | 'light' | 'unknown'",
        'tile?': 'boolean',
      }),
    )
    .output(BoardBackgroundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdBoardBackgroundsIdBackground: t.procedure
    .input(type({ id: TrelloIDSchema, idBackground: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardStars: t.procedure.input(type({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMembersIdBoardStars: t.procedure
    .input(
      type({
        id: type(TrelloIDSchema).or('string'),
        idBoard: TrelloIDSchema,
        pos: PosStringOrNumberSchema,
      }),
    )
    .output(type(BoardStarsSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardStarsIdStar: t.procedure
    .input(type({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
    .output(BoardStarsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdBoardStarsIdStar: t.procedure
    .input(type({ id: TrelloIDSchema, idStar: TrelloIDSchema, 'pos?': PosStringOrNumberSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdBoardStarsIdStar: t.procedure
    .input(type({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoards: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': "'all' | 'closed' | 'members' | 'open' | 'organization' | 'public' | 'starred'",
        'fields?': BoardFieldsSchema,
        'lists?': "'all' | 'closed' | 'none' | 'open'",
        'organization?': 'boolean',
        'organization_fields?': OrganizationFieldsSchema,
      }),
    )
    .output(type(BoardSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdBoardsInvited: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': BoardFieldsSchema }))
    .output(type(BoardSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCards: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': "'all' | 'closed' | 'complete' | 'incomplete' | 'none' | 'open' | 'visible'",
      }),
    )
    .output(type(CardSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomBoardBackgrounds: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(type(BoardBackgroundSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdCustomBoardBackgrounds: t.procedure
    .input(type({ id: TrelloIDSchema, file: 'File' }))
    .output(BoardBackgroundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomBoardBackgroundsIdBackground: t.procedure
    .input(type({ id: type(TrelloIDSchema).or('string'), idBackground: TrelloIDSchema }))
    .output(BoardBackgroundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdCustomBoardBackgroundsIdBackground: t.procedure
    .input(
      type({
        id: type(TrelloIDSchema).or('string'),
        idBackground: TrelloIDSchema,
        'brightness?': "'dark' | 'light' | 'unknown'",
        'tile?': 'boolean',
      }),
    )
    .output(BoardBackgroundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdCustomBoardBackgroundsIdBackground: t.procedure
    .input(type({ id: type(TrelloIDSchema).or('string'), idBackground: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomEmoji: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(type(CustomEmojiSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdCustomEmoji: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        file: 'File',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(CustomEmojiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomEmojiIdEmoji: t.procedure
    .input(
      type({ id: TrelloIDSchema, idEmoji: TrelloIDSchema, 'fields?': "'name' | 'url' | 'all'" }),
    )
    .output(CustomEmojiSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomStickers: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(type(CustomStickerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdCustomStickers: t.procedure
    .input(type({ id: TrelloIDSchema, file: 'File' }))
    .output(CustomStickerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdCustomStickersIdSticker: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        idSticker: TrelloIDSchema,
        'fields?': "'scaled' | 'url' | 'all'",
      }),
    )
    .output(CustomStickerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdCustomStickersIdSticker: t.procedure
    .input(type({ id: TrelloIDSchema, idSticker: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdNotifications: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'entities?': 'boolean',
        'display?': 'boolean',
        'filter?': 'string',
        'read_filter?': 'string',
        'fields?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'before?': 'string',
        'since?': 'string',
        'memberCreator?': 'boolean',
        'memberCreator_fields?': 'string',
      }),
    )
    .output(type(NotificationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdOrganizations: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': "'all' | 'members' | 'none' | 'public'",
        'fields?': OrganizationFieldsSchema,
        'paid_account?': 'boolean',
      }),
    )
    .output(type(OrganizationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdOrganizationsInvited: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': OrganizationFieldsSchema }))
    .output(type(OrganizationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdSavedSearches: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(type(SavedSearchSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdSavedSearches: t.procedure
    .input(
      type({ id: TrelloIDSchema, name: 'string', query: 'string', pos: PosStringOrNumberSchema }),
    )
    .output(SavedSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdSavedSearchesIdSearch: t.procedure
    .input(type({ id: 'string', idSearch: 'string' }))
    .output(SavedSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdSavedSearchesIdSearch: t.procedure
    .input(
      type({
        id: 'string',
        idSearch: 'string',
        'name?': 'string',
        'query?': 'string',
        'pos?': 'string',
      }),
    )
    .output(SavedSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembersIdSavedSearchesIdSearch: t.procedure
    .input(type({ id: 'string', idSearch: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdTokens: t.procedure
    .input(type({ id: TrelloIDSchema, 'webhooks?': 'boolean' }))
    .output(type(TokenSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembersIdAvatar: t.procedure.input(type({ id: 'string', file: 'File' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMembersIdOneTimeMessagesDismissed: t.procedure
    .input(type({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdNotificationChannelSettings: t.procedure
    .input(type({ id: type(TrelloIDSchema).or('string') }))
    .output(type(NotificationChannelSettingsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdNotificationChannelSettings: t.procedure
    .input(
      type({
        id: type(TrelloIDSchema).or('string'),
        channel: ChannelSchema,
        blockedKeys: type(BlockedKeySchema)
          .or(type(BlockedKeySchema).array())
          .describe('Blocked key or array of blocked keys.'),
      }),
    )
    .output(NotificationChannelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembersIdNotificationChannelSettingsChannel: t.procedure
    .input(type({ id: type(TrelloIDSchema).or('string'), channel: ChannelSchema }))
    .output(NotificationChannelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdNotificationChannelSettingsChannel: t.procedure
    .input(
      type({
        id: type(TrelloIDSchema).or('string'),
        channel: ChannelSchema,
        blockedKeys: type(BlockedKeySchema)
          .or(type(BlockedKeySchema).array())
          .describe('Singular key or array of notification keys'),
      }),
    )
    .output(NotificationChannelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembersIdNotificationChannelSettingsChannelBlockedKeys: t.procedure
    .input(
      type({
        id: type(TrelloIDSchema).or('string'),
        channel: ChannelSchema,
        blockedKeys: BlockedKeySchema,
      }),
    )
    .output(NotificationChannelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
