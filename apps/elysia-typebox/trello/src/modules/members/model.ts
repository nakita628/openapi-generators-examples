import { t, type UnwrapSchema } from 'elysia'
import {
  BlockedKeySchema,
  BoardSchema,
  BoardBackgroundSchema,
  BoardStarsSchema,
  CardSchema,
  ChannelSchema,
  CustomEmojiSchema,
  CustomStickerSchema,
  MemberSchema,
  NotificationSchema,
  NotificationChannelSettingsSchema,
  OrganizationSchema,
  SavedSearchSchema,
  TokenSchema,
} from '../../components/schemas'

export const MembersModel = {
  getMembersIdParams: t.Object({
    id: t.Union([
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
      t.String(),
    ]),
  }),
  getMembersIdQuery: t.Object({
    actions: t.Optional(t.String()),
    boards: t.Optional(t.String()),
    boardBackgrounds: t.Optional(
      t.UnionEnum(['all', 'custom', 'default', 'none', 'premium'], { default: 'none' }),
    ),
    boardsInvited: t.Optional(
      t.UnionEnum(
        ['closed', 'members', 'open', 'organization', 'pinned', 'public', 'starred', 'unpinned'],
        { default: undefined },
      ),
    ),
    boardsInvited_fields: t.Optional(
      t.UnionEnum(
        [
          'id',
          'name',
          'desc',
          'descData',
          'closed',
          'idMemberCreator',
          'idOrganization',
          'pinned',
          'url',
          'shortUrl',
          'prefs',
          'labelNames',
          'starred',
          'limits',
          'memberships',
          'enterpriseOwned',
        ],
        { default: 'name,closed,idOrganization,pinned' },
      ),
    ),
    boardStars: t.Optional(t.Boolean({ default: false })),
    cards: t.Optional(t.String({ default: 'none' })),
    customBoardBackgrounds: t.Optional(t.UnionEnum(['all', 'none'], { default: 'none' })),
    customEmoji: t.Optional(t.UnionEnum(['all', 'none'], { default: 'none' })),
    customStickers: t.Optional(t.UnionEnum(['all', 'none'], { default: 'none' })),
    fields: t.Optional(t.Literal('id', { default: 'all' })),
    notifications: t.Optional(t.String()),
    organizations: t.Optional(
      t.UnionEnum(['all', 'members', 'none', 'public'], { default: 'none' }),
    ),
    organization_fields: t.Optional(t.UnionEnum(['id', 'name'], { default: 'all' })),
    organization_paid_account: t.Optional(t.Boolean({ default: false })),
    organizationsInvited: t.Optional(
      t.UnionEnum(['all', 'members', 'none', 'public'], { default: 'none' }),
    ),
    organizationsInvited_fields: t.Optional(t.UnionEnum(['id', 'name'], { default: 'all' })),
    paid_account: t.Optional(t.Boolean({ default: false })),
    savedSearches: t.Optional(t.Boolean({ default: false })),
    tokens: t.Optional(t.UnionEnum(['all', 'none'], { default: 'none' })),
  }),
  getMembersIdResponse200: MemberSchema,
  putMembersIdParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putMembersIdQuery: t.Object({
    fullName: t.Optional(t.String()),
    initials: t.Optional(t.String({ minLength: 1, maxLength: 4 })),
    username: t.Optional(t.String()),
    bio: t.Optional(t.String()),
    avatarSource: t.Optional(t.UnionEnum(['gravatar', 'none', 'upload'], { default: undefined })),
    'prefs/colorBlind': t.Optional(t.Boolean()),
    'prefs/locale': t.Optional(t.String()),
    'prefs/minutesBetweenSummaries': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  putMembersIdResponse200: MemberSchema,
  getMembersIdFieldParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    field: t.Literal('id'),
  }),
  getMembersIdFieldResponse200: MemberSchema,
  getMembersIdActionsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdActionsQuery: t.Object({ filter: t.Optional(t.String()) }),
  getMembersIdActionsResponse200: t.Array(MemberSchema),
  getMembersIdBoardbackgroundsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdBoardbackgroundsQuery: t.Object({
    filter: t.Optional(
      t.UnionEnum(['all', 'custom', 'default', 'none', 'premium'], { default: 'all' }),
    ),
  }),
  getMembersIdBoardbackgroundsResponse200: t.Array(BoardBackgroundSchema),
  postMembersIdBoardbackgrounds1Params: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postMembersIdBoardbackgrounds1Query: t.Object({ file: t.File() }),
  postMembersIdBoardbackgrounds1Response200: t.Array(BoardBackgroundSchema),
  getMembersIdBoardbackgroundsIdbackgroundParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idBackground: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdBoardbackgroundsIdbackgroundQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile'], { default: 'all' }),
    ),
  }),
  putMembersIdBoardbackgroundsIdbackgroundParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idBackground: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putMembersIdBoardbackgroundsIdbackgroundQuery: t.Object({
    brightness: t.Optional(t.UnionEnum(['dark', 'light', 'unknown'], { default: undefined })),
    tile: t.Optional(t.Boolean()),
  }),
  deleteMembersIdBoardbackgroundsIdbackgroundParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idBackground: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdBoardstarsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postMembersIdBoardstarsParams: t.Object({
    id: t.Union([
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
      t.String(),
    ]),
  }),
  postMembersIdBoardstarsQuery: t.Object({
    idBoard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    pos: t.Union([
      t.UnionEnum(['top', 'bottom'], { default: undefined }),
      t.Number({ format: 'float', example: 1293.5 }),
    ]),
  }),
  postMembersIdBoardstarsResponse200: t.Array(BoardStarsSchema),
  getMembersIdBoardstarsIdstarParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idStar: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putMembersIdBoardstarsIdstarParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idStar: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putMembersIdBoardstarsIdstarQuery: t.Object({
    pos: t.Optional(
      t.Union([
        t.UnionEnum(['top', 'bottom'], { default: undefined }),
        t.Number({ format: 'float', example: 1293.5 }),
      ]),
    ),
  }),
  deleteMembersIdBoardstarsIdstarParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idStar: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdBoardsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdBoardsQuery: t.Object({
    filter: t.Optional(
      t.UnionEnum(['all', 'closed', 'members', 'open', 'organization', 'public', 'starred'], {
        default: 'all',
      }),
    ),
    fields: t.Optional(
      t.UnionEnum(
        [
          'id',
          'name',
          'desc',
          'descData',
          'closed',
          'idMemberCreator',
          'idOrganization',
          'pinned',
          'url',
          'shortUrl',
          'prefs',
          'labelNames',
          'starred',
          'limits',
          'memberships',
          'enterpriseOwned',
        ],
        { default: 'all' },
      ),
    ),
    lists: t.Optional(t.UnionEnum(['all', 'closed', 'none', 'open'], { default: 'none' })),
    organization: t.Optional(t.Boolean({ default: false })),
    organization_fields: t.Optional(t.UnionEnum(['id', 'name'], { default: 'name,displayName' })),
  }),
  getMembersIdBoardsResponse200: t.Array(BoardSchema),
  getMembersIdBoardsinvitedParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdBoardsinvitedQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'id',
          'name',
          'desc',
          'descData',
          'closed',
          'idMemberCreator',
          'idOrganization',
          'pinned',
          'url',
          'shortUrl',
          'prefs',
          'labelNames',
          'starred',
          'limits',
          'memberships',
          'enterpriseOwned',
        ],
        { default: 'all' },
      ),
    ),
  }),
  getMembersIdBoardsinvitedResponse200: t.Array(BoardSchema),
  getMembersIdCardsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdCardsQuery: t.Object({
    filter: t.Optional(
      t.UnionEnum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible'], {
        default: 'visible',
      }),
    ),
  }),
  getMembersIdCardsResponse200: t.Array(CardSchema),
  getMembersIdCustomboardbackgroundsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdCustomboardbackgroundsResponse200: t.Array(BoardBackgroundSchema),
  membersidcustomboardbackgrounds1Params: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  membersidcustomboardbackgrounds1Query: t.Object({ file: t.File() }),
  getMembersIdCustomboardbackgroundsIdbackgroundParams: t.Object({
    id: t.Union([
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
      t.String(),
    ]),
    idBackground: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putMembersIdCustomboardbackgroundsIdbackgroundParams: t.Object({
    id: t.Union([
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
      t.String(),
    ]),
    idBackground: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putMembersIdCustomboardbackgroundsIdbackgroundQuery: t.Object({
    brightness: t.Optional(t.UnionEnum(['dark', 'light', 'unknown'], { default: undefined })),
    tile: t.Optional(t.Boolean()),
  }),
  deleteMembersIdCustomboardbackgroundsIdbackgroundParams: t.Object({
    id: t.Union([
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
      t.String(),
    ]),
    idBackground: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdCustomemojiParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdCustomemojiResponse200: t.Array(CustomEmojiSchema),
  postMembersIdCustomemojiParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postMembersIdCustomemojiQuery: t.Object({
    file: t.File(),
    name: t.String({ minLength: 2, maxLength: 64 }),
  }),
  membersidcustomemojiidemojiParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idEmoji: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  membersidcustomemojiidemojiQuery: t.Object({
    fields: t.Optional(t.UnionEnum(['name', 'url', 'all'], { default: 'all' })),
  }),
  getMembersIdCustomstickersParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdCustomstickersResponse200: t.Array(CustomStickerSchema),
  postMembersIdCustomstickersParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postMembersIdCustomstickersQuery: t.Object({ file: t.File() }),
  getMembersIdCustomstickersIdstickerParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idSticker: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdCustomstickersIdstickerQuery: t.Object({
    fields: t.Optional(t.UnionEnum(['scaled', 'url', 'all'], { default: 'all' })),
  }),
  deleteMembersIdCustomstickersIdstickerParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idSticker: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdNotificationsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdNotificationsQuery: t.Object({
    entities: t.Optional(t.Boolean({ default: false })),
    display: t.Optional(t.Boolean({ default: false })),
    filter: t.Optional(t.String({ default: 'all' })),
    read_filter: t.Optional(t.String({ default: 'all' })),
    fields: t.Optional(t.String({ default: 'all' })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '50' }),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: '0' }),
    ),
    before: t.Optional(t.String()),
    since: t.Optional(t.String()),
    memberCreator: t.Optional(t.Boolean({ default: true })),
    memberCreator_fields: t.Optional(
      t.String({ default: 'avatarHash,fullName,initials,username' }),
    ),
  }),
  getMembersIdNotificationsResponse200: t.Array(NotificationSchema),
  getMembersIdOrganizationsParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdOrganizationsQuery: t.Object({
    filter: t.Optional(t.UnionEnum(['all', 'members', 'none', 'public'], { default: 'all' })),
    fields: t.Optional(t.UnionEnum(['id', 'name'], { default: 'all' })),
    paid_account: t.Optional(t.Boolean({ default: false })),
  }),
  getMembersIdOrganizationsResponse200: t.Array(OrganizationSchema),
  getMembersIdOrganizationsinvitedParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdOrganizationsinvitedQuery: t.Object({
    fields: t.Optional(t.UnionEnum(['id', 'name'], { default: 'all' })),
  }),
  getMembersIdOrganizationsinvitedResponse200: t.Array(OrganizationSchema),
  getMembersIdSavedsearchesParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdSavedsearchesResponse200: t.Array(SavedSearchSchema),
  postMembersIdSavedsearchesParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postMembersIdSavedsearchesQuery: t.Object({
    name: t.String(),
    query: t.String(),
    pos: t.Union([
      t.UnionEnum(['top', 'bottom'], { default: undefined }),
      t.Number({ format: 'float', example: 1293.5 }),
    ]),
  }),
  getMembersIdSavedsearchesIdsearchParams: t.Object({ id: t.String(), idSearch: t.String() }),
  putMembersIdSavedsearchesIdsearchParams: t.Object({ id: t.String(), idSearch: t.String() }),
  putMembersIdSavedsearchesIdsearchQuery: t.Object({
    name: t.Optional(t.String()),
    query: t.Optional(t.String()),
    pos: t.Optional(t.String()),
  }),
  deleteMembersIdSavedsearchesIdsearchParams: t.Object({ id: t.String(), idSearch: t.String() }),
  getMembersIdTokensParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdTokensQuery: t.Object({ webhooks: t.Optional(t.Boolean({ default: false })) }),
  getMembersIdTokensResponse200: t.Array(TokenSchema),
  membersidavatarParams: t.Object({ id: t.String() }),
  membersidavatarQuery: t.Object({ file: t.File() }),
  postMembersIdOnetimemessagesdismissedParams: t.Object({
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postMembersIdOnetimemessagesdismissedQuery: t.Object({
    value: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getMembersIdNotificationChannelSettingsParams: t.Object({
    id: t.Union([
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
      t.String(),
    ]),
  }),
  getMembersIdNotificationChannelSettingsResponse200: t.Array(NotificationChannelSettingsSchema),
  putMembersIdNotificationChannelSettingsParams: t.Object({
    id: t.Union([
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
      t.String(),
    ]),
  }),
  putMembersIdNotificationChannelSettingsBody: t.Object({
    channel: ChannelSchema,
    blockedKeys: t.Union([BlockedKeySchema, t.Array(BlockedKeySchema)], {
      description: 'Blocked key or array of blocked keys.',
    }),
  }),
  getMembersIdNotificationChannelSettingsChannelParams: t.Object({
    id: t.Union([
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
      t.String(),
    ]),
    channel: t.Literal('email', { example: 'email' }),
  }),
  putMembersIdNotificationChannelSettingsChannelParams: t.Object({
    id: t.Union([
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
      t.String(),
    ]),
    channel: t.Literal('email', { example: 'email' }),
  }),
  putMembersIdNotificationChannelSettingsChannelBody: t.Object({
    blockedKeys: t.Union([BlockedKeySchema, t.Array(BlockedKeySchema)], {
      description: 'Singular key or array of notification keys',
    }),
  }),
  putMembersIdNotificationChannelSettingsChannelBlockedKeysParams: t.Object({
    id: t.Union([
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
      t.String(),
    ]),
    channel: t.Literal('email', { example: 'email' }),
    blockedKeys: t.UnionEnum(
      [
        'notification_comment_card',
        'notification_added_a_due_date',
        'notification_changed_due_date',
        'notification_card_due_soon',
        'notification_removed_from_card',
        'notification_added_attachment_to_card',
        'notification_created_card',
        'notification_moved_card',
        'notification_archived_card',
        'notification_unarchived_card',
      ],
      { example: 'notification_comment_card', default: undefined },
    ),
  }),
} as const

export type MembersModel = {
  [k in keyof typeof MembersModel]: UnwrapSchema<(typeof MembersModel)[k]>
}
