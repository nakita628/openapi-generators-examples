import { Elysia, t } from 'elysia'
import {
  BlockedKeySchema,
  BoardSchema,
  BoardBackgroundSchema,
  BoardStarsSchema,
  CardSchema,
  CardAgingSchema,
  ChannelSchema,
  ChecklistSchema,
  ColorSchema,
  CustomEmojiSchema,
  CustomStickerSchema,
  ImageDescriptorSchema,
  LabelSchema,
  LimitsSchema,
  LimitsObjectSchema,
  MemberSchema,
  MemberPrefsSchema,
  NotificationSchema,
  NotificationChannelSettingsSchema,
  OrganizationSchema,
  OrganizationPrefsSchema,
  PrefsSchema,
  SavedSearchSchema,
  TokenSchema,
  TokenPermissionSchema,
  TrelloIDSchema,
  PosStringOrNumberSchema,
} from '../../components/schemas'
import { MembersModel } from './model'

export const members = new Elysia()
  .model({
    BlockedKey: BlockedKeySchema,
    Board: BoardSchema,
    BoardBackground: BoardBackgroundSchema,
    BoardStars: BoardStarsSchema,
    Card: CardSchema,
    CardAging: CardAgingSchema,
    Channel: ChannelSchema,
    Checklist: ChecklistSchema,
    Color: ColorSchema,
    CustomEmoji: CustomEmojiSchema,
    CustomSticker: CustomStickerSchema,
    ImageDescriptor: ImageDescriptorSchema,
    Label: LabelSchema,
    Limits: LimitsSchema,
    LimitsObject: LimitsObjectSchema,
    Member: MemberSchema,
    MemberPrefs: MemberPrefsSchema,
    Notification: NotificationSchema,
    NotificationChannelSettings: NotificationChannelSettingsSchema,
    Organization: OrganizationSchema,
    OrganizationPrefs: OrganizationPrefsSchema,
    Prefs: PrefsSchema,
    SavedSearch: SavedSearchSchema,
    Token: TokenSchema,
    TokenPermission: TokenPermissionSchema,
    TrelloID: TrelloIDSchema,
    PosStringOrNumber: PosStringOrNumberSchema,
  })
  .get('/members/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdParams,
    query: MembersModel.getMembersIdQuery,
    response: { 200: MembersModel.getMembersIdResponse200 },
    detail: {
      tags: [],
      summary: 'Get a Member',
      description: 'Get a member',
      operationId: 'get-members=id',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/members/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.putMembersIdParams,
    query: MembersModel.putMembersIdQuery,
    response: { 200: MembersModel.putMembersIdResponse200 },
    detail: {
      tags: [],
      summary: 'Update a Member',
      description: 'Update a Member',
      operationId: 'put-members-id',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .get('/members/:id/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdFieldParams,
    response: { 200: MembersModel.getMembersIdFieldResponse200 },
    detail: {
      tags: [],
      summary: 'Get a field on a Member',
      description: 'Get a particular property of a member',
      operationId: 'get-members-id-field',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/members/:id/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdActionsParams,
    query: MembersModel.getMembersIdActionsQuery,
    response: { 200: MembersModel.getMembersIdActionsResponse200 },
    detail: {
      tags: [],
      summary: "Get a Member's Actions",
      description: 'List the actions for a member',
      operationId: 'get-members-id-actions',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/members/:id/boardBackgrounds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdBoardbackgroundsParams,
    query: MembersModel.getMembersIdBoardbackgroundsQuery,
    response: { 200: MembersModel.getMembersIdBoardbackgroundsResponse200 },
    detail: {
      tags: [],
      summary: "Get Member's custom Board backgrounds",
      description: "Get a member's custom board backgrounds",
      operationId: 'get-members-id-boardbackgrounds',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .post('/members/:id/boardBackgrounds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.postMembersIdBoardbackgrounds1Params,
    query: MembersModel.postMembersIdBoardbackgrounds1Query,
    response: { 200: MembersModel.postMembersIdBoardbackgrounds1Response200 },
    detail: {
      tags: [],
      summary: 'Upload new boardBackground for Member',
      description: 'Upload a new boardBackground',
      operationId: 'post-members-id-boardbackgrounds-1',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .get('/members/:id/boardBackgrounds/:idBackground', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdBoardbackgroundsIdbackgroundParams,
    query: MembersModel.getMembersIdBoardbackgroundsIdbackgroundQuery,
    response: { 200: 'BoardBackground' },
    detail: {
      tags: [],
      summary: 'Get a boardBackground of a Member',
      description: "Get a member's board background",
      operationId: 'get-members-id-boardbackgrounds-idbackground',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .put('/members/:id/boardBackgrounds/:idBackground', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.putMembersIdBoardbackgroundsIdbackgroundParams,
    query: MembersModel.putMembersIdBoardbackgroundsIdbackgroundQuery,
    response: { 200: 'BoardBackground' },
    detail: {
      tags: [],
      summary: "Update a Member's custom Board background",
      description: 'Update a board background',
      operationId: 'put-members-id-boardbackgrounds-idbackground',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .delete('/members/:id/boardBackgrounds/:idBackground', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.deleteMembersIdBoardbackgroundsIdbackgroundParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Delete a Member's custom Board background",
      description: 'Delete a board background',
      operationId: 'delete-members-id-boardbackgrounds-idbackground',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .get('/members/:id/boardStars', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdBoardstarsParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Get a Member's boardStars",
      description: "List a member's board stars",
      operationId: 'get-members-id-boardstars',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .post('/members/:id/boardStars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.postMembersIdBoardstarsParams,
    query: MembersModel.postMembersIdBoardstarsQuery,
    response: { 200: MembersModel.postMembersIdBoardstarsResponse200 },
    detail: {
      tags: [],
      summary: 'Create Star for Board',
      description: 'Star a new board on behalf of a Member',
      operationId: 'post-members-id-boardstars',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .get('/members/:id/boardStars/:idStar', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdBoardstarsIdstarParams,
    response: { 200: 'BoardStars' },
    detail: {
      tags: [],
      summary: 'Get a boardStar of Member',
      description: 'Get a specific boardStar',
      operationId: 'get-members-id-boardstars-idstar',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .put('/members/:id/boardStars/:idStar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.putMembersIdBoardstarsIdstarParams,
    query: MembersModel.putMembersIdBoardstarsIdstarQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update the position of a boardStar of Member',
      description: 'Update the position of a starred board',
      operationId: 'put-members-id-boardstars-idstar',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .delete('/members/:id/boardStars/:idStar', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.deleteMembersIdBoardstarsIdstarParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete Star for Board',
      description: 'Unstar a board',
      operationId: 'delete-members-id-boardstars-idstar',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .get('/members/:id/boards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdBoardsParams,
    query: MembersModel.getMembersIdBoardsQuery,
    response: { 200: MembersModel.getMembersIdBoardsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Boards that Member belongs to',
      description: 'Lists the boards that the user is a member of.',
      operationId: 'get-members-id-boards',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/members/:id/boardsInvited', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdBoardsinvitedParams,
    query: MembersModel.getMembersIdBoardsinvitedQuery,
    response: { 200: MembersModel.getMembersIdBoardsinvitedResponse200 },
    detail: {
      tags: [],
      summary: 'Get Boards the Member has been invited to',
      description: 'Get the boards the member has been invited to',
      operationId: 'get-members-id-boardsinvited',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/members/:id/cards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdCardsParams,
    query: MembersModel.getMembersIdCardsQuery,
    response: { 200: MembersModel.getMembersIdCardsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Cards the Member is on',
      description: 'Gets the cards a member is on',
      operationId: 'get-members-id-cards',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/members/:id/customBoardBackgrounds', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdCustomboardbackgroundsParams,
    response: { 200: MembersModel.getMembersIdCustomboardbackgroundsResponse200 },
    detail: {
      tags: [],
      summary: "Get a Member's custom Board Backgrounds",
      description: "Get a member's custom board backgrounds",
      operationId: 'get-members-id-customboardbackgrounds',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .post('/members/:id/customBoardBackgrounds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.membersidcustomboardbackgrounds1Params,
    query: MembersModel.membersidcustomboardbackgrounds1Query,
    response: { 200: 'BoardBackground' },
    detail: {
      tags: [],
      summary: 'Create a new custom Board Background',
      description: 'Upload a new custom board background',
      operationId: 'membersidcustomboardbackgrounds-1',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/members/:id/customBoardBackgrounds/:idBackground', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdCustomboardbackgroundsIdbackgroundParams,
    response: { 200: 'BoardBackground' },
    detail: {
      tags: [],
      summary: 'Get custom Board Background of Member',
      description: 'Get a specific custom board background',
      operationId: 'get-members-id-customboardbackgrounds-idbackground',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/members/:id/customBoardBackgrounds/:idBackground', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.putMembersIdCustomboardbackgroundsIdbackgroundParams,
    query: MembersModel.putMembersIdCustomboardbackgroundsIdbackgroundQuery,
    response: { 200: 'BoardBackground' },
    detail: {
      tags: [],
      summary: 'Update custom Board Background of Member',
      description: 'Update a specific custom board background',
      operationId: 'put-members-id-customboardbackgrounds-idbackground',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/members/:id/customBoardBackgrounds/:idBackground', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.deleteMembersIdCustomboardbackgroundsIdbackgroundParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete custom Board Background of Member',
      description: 'Delete a specific custom board background',
      operationId: 'delete-members-id-customboardbackgrounds-idbackground',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/members/:id/customEmoji', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdCustomemojiParams,
    response: { 200: MembersModel.getMembersIdCustomemojiResponse200 },
    detail: {
      tags: [],
      summary: "Get a Member's customEmojis",
      description: "Get a Member's uploaded custom Emojis",
      operationId: 'get-members-id-customemoji',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .post('/members/:id/customEmoji', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.postMembersIdCustomemojiParams,
    query: MembersModel.postMembersIdCustomemojiQuery,
    response: { 200: 'CustomEmoji' },
    detail: {
      tags: [],
      summary: 'Create custom Emoji for Member',
      description: 'Create a new custom Emoji',
      operationId: 'post-members-id-customemoji',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .get('/members/:id/customEmoji/:idEmoji', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.membersidcustomemojiidemojiParams,
    query: MembersModel.membersidcustomemojiidemojiQuery,
    response: { 200: 'CustomEmoji' },
    detail: {
      tags: [],
      summary: "Get a Member's custom Emoji",
      description: "Get a Member's custom Emoji",
      operationId: 'membersidcustomemojiidemoji',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .get('/members/:id/customStickers', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdCustomstickersParams,
    response: { 200: MembersModel.getMembersIdCustomstickersResponse200 },
    detail: {
      tags: [],
      summary: "Get Member's custom Stickers",
      description: "Get a Member's uploaded stickers",
      operationId: 'get-members-id-customstickers',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .post('/members/:id/customStickers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.postMembersIdCustomstickersParams,
    query: MembersModel.postMembersIdCustomstickersQuery,
    response: { 200: 'CustomSticker' },
    detail: {
      tags: [],
      summary: 'Create custom Sticker for Member',
      description: 'Upload a new custom sticker',
      operationId: 'post-members-id-customstickers',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .get('/members/:id/customStickers/:idSticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdCustomstickersIdstickerParams,
    query: MembersModel.getMembersIdCustomstickersIdstickerQuery,
    response: { 200: 'CustomSticker' },
    detail: {
      tags: [],
      summary: "Get a Member's custom Sticker",
      description: "Get a Member's custom Sticker",
      operationId: 'get-members-id-customstickers-idsticker',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .delete('/members/:id/customStickers/:idSticker', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.deleteMembersIdCustomstickersIdstickerParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: "Delete a Member's custom Sticker",
      description: "Delete a Member's custom Sticker",
      operationId: 'delete-members-id-customstickers-idsticker',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .get('/members/:id/notifications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdNotificationsParams,
    query: MembersModel.getMembersIdNotificationsQuery,
    response: { 200: MembersModel.getMembersIdNotificationsResponse200 },
    detail: {
      tags: [],
      summary: "Get Member's Notifications",
      description: "Get a member's notifications",
      operationId: 'get-members-id-notifications',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .get('/members/:id/organizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdOrganizationsParams,
    query: MembersModel.getMembersIdOrganizationsQuery,
    response: { 200: MembersModel.getMembersIdOrganizationsResponse200 },
    detail: {
      tags: [],
      summary: "Get Member's Organizations",
      description: "Get a member's Workspaces",
      operationId: 'get-members-id-organizations',
      security: [{ OAuth2: ['read:organization:trello'] }],
    },
  })
  .get('/members/:id/organizationsInvited', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdOrganizationsinvitedParams,
    query: MembersModel.getMembersIdOrganizationsinvitedQuery,
    response: { 200: MembersModel.getMembersIdOrganizationsinvitedResponse200 },
    detail: {
      tags: [],
      summary: 'Get Organizations a Member has been invited to',
      description: "Get a member's Workspaces they have been invited to",
      operationId: 'get-members-id-organizationsinvited',
      security: [{ OAuth2: ['read:organization:trello'] }],
    },
  })
  .get('/members/:id/savedSearches', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdSavedsearchesParams,
    response: { 200: MembersModel.getMembersIdSavedsearchesResponse200 },
    detail: {
      tags: [],
      summary: "Get Member's saved searched",
      description: 'List the saved searches of a Member',
      operationId: 'get-members-id-savedsearches',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .post('/members/:id/savedSearches', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.postMembersIdSavedsearchesParams,
    query: MembersModel.postMembersIdSavedsearchesQuery,
    response: { 200: 'SavedSearch' },
    detail: {
      tags: [],
      summary: 'Create saved Search for Member',
      description: 'Create a saved search',
      operationId: 'post-members-id-savedsearches',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .get('/members/:id/savedSearches/:idSearch', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdSavedsearchesIdsearchParams,
    response: { 200: 'SavedSearch' },
    detail: {
      tags: [],
      summary: 'Get a saved search',
      description: 'Get a saved search',
      operationId: 'get-members-id-savedsearches-idsearch',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .put('/members/:id/savedSearches/:idSearch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.putMembersIdSavedsearchesIdsearchParams,
    query: MembersModel.putMembersIdSavedsearchesIdsearchQuery,
    response: { 200: 'SavedSearch' },
    detail: {
      tags: [],
      summary: 'Update a saved search',
      description: 'Update a saved search',
      operationId: 'put-members-id-savedsearches-idsearch',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .delete('/members/:id/savedSearches/:idSearch', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.deleteMembersIdSavedsearchesIdsearchParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a saved search',
      description: 'Delete a saved search',
      operationId: 'delete-members-id-savedsearches-idsearch',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .get('/members/:id/tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdTokensParams,
    query: MembersModel.getMembersIdTokensQuery,
    response: { 200: MembersModel.getMembersIdTokensResponse200 },
    detail: {
      tags: [],
      summary: "Get Member's Tokens",
      description: 'List a members app tokens',
      operationId: 'get-members-id-tokens',
      security: [{ OAuth2: ['read:member:trello', 'write:member:trello'] }],
    },
  })
  .post('/members/:id/avatar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.membersidavatarParams,
    query: MembersModel.membersidavatarQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create Avatar for Member',
      description: 'Create a new avatar for a member',
      operationId: 'membersidavatar',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .post('/members/:id/oneTimeMessagesDismissed', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.postMembersIdOnetimemessagesdismissedParams,
    query: MembersModel.postMembersIdOnetimemessagesdismissedQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Dismiss a message for Member',
      description: 'Dismiss a message',
      operationId: 'post-members-id-onetimemessagesdismissed',
    },
  })
  .get('/members/:id/notificationChannelSettings', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdNotificationChannelSettingsParams,
    response: { 200: MembersModel.getMembersIdNotificationChannelSettingsResponse200 },
    detail: {
      tags: [],
      summary: "Get a Member's notification channel settings",
      description: "Get a member's notification channel settings",
      operationId: 'get-members-id-notificationChannelSettings',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .put('/members/:id/notificationChannelSettings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.putMembersIdNotificationChannelSettingsParams,
    body: MembersModel.putMembersIdNotificationChannelSettingsBody,
    response: { 200: 'NotificationChannelSettings' },
    detail: {
      tags: [],
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      operationId: 'put-members-id-notificationChannelSettings',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .get('/members/:id/notificationChannelSettings/:channel', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersIdNotificationChannelSettingsChannelParams,
    response: { 200: 'NotificationChannelSettings' },
    detail: {
      tags: [],
      summary: 'Get blocked notification keys of Member on this channel',
      description: 'Get blocked notification keys of Member on a specific channel',
      operationId: 'get-members-id-notificationChannelSettings-channel',
      security: [{ OAuth2: ['read:member:trello'] }],
    },
  })
  .put('/members/:id/notificationChannelSettings/:channel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.putMembersIdNotificationChannelSettingsChannelParams,
    body: MembersModel.putMembersIdNotificationChannelSettingsChannelBody,
    response: { 200: 'NotificationChannelSettings' },
    detail: {
      tags: [],
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      operationId: 'put-members-id-notificationChannelSettings-channel',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
  .put('/members/:id/notificationChannelSettings/:channel/:blockedKeys', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.putMembersIdNotificationChannelSettingsChannelBlockedKeysParams,
    response: { 200: 'NotificationChannelSettings' },
    detail: {
      tags: [],
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      operationId: 'put-members-id-notificationChannelSettings-channel-blockedKeys',
      security: [{ OAuth2: ['write:member:trello'] }],
    },
  })
