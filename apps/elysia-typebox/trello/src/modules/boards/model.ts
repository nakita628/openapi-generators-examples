import { t, type UnwrapSchema } from 'elysia'
import {
  ActionSchema,
  BoardStarsSchema,
  CustomFieldSchema,
  LabelSchema,
  PluginSchema,
  TrelloListSchema,
} from '../../components/schemas'

export const BoardsModel = {
  getBoardsIdMembershipsParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getBoardsIdMembershipsQuery: t.Object({
    filter: t.Optional(t.UnionEnum(['admins', 'all', 'none', 'normal'], { default: 'all' })),
    activity: t.Optional(t.Boolean({ default: false })),
    orgMemberType: t.Optional(t.Boolean({ default: false })),
    member: t.Optional(t.Boolean({ default: false })),
    member_fields: t.Optional(t.Literal('id', { default: 'fullname,username' })),
  }),
  getBoardsIdParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getBoardsIdQuery: t.Object({
    actions: t.Optional(t.String({ default: 'all' })),
    boardStars: t.Optional(t.String({ default: 'none' })),
    cards: t.Optional(t.String({ default: 'none' })),
    card_pluginData: t.Optional(t.Boolean({ default: false })),
    checklists: t.Optional(t.String({ default: 'none' })),
    customFields: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(
      t.String({
        default: 'name,desc,descData,closed,idOrganization,pinned,url,shortUrl,prefs,labelNames',
      }),
    ),
    labels: t.Optional(t.String()),
    lists: t.Optional(t.String({ default: 'open' })),
    members: t.Optional(t.String({ default: 'none' })),
    memberships: t.Optional(t.String({ default: 'none' })),
    pluginData: t.Optional(t.Boolean({ default: false })),
    organization: t.Optional(t.Boolean({ default: false })),
    organization_pluginData: t.Optional(t.Boolean({ default: false })),
    myPrefs: t.Optional(t.Boolean({ default: false })),
    tags: t.Optional(t.Boolean({ default: false })),
  }),
  putBoardsIdParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putBoardsIdQuery: t.Object({
    name: t.Optional(t.String()),
    desc: t.Optional(t.String()),
    closed: t.Optional(t.Boolean()),
    subscribed: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    idOrganization: t.Optional(t.String()),
    'prefs/permissionLevel': t.Optional(t.String()),
    'prefs/selfJoin': t.Optional(t.Boolean()),
    'prefs/cardCovers': t.Optional(t.Boolean()),
    'prefs/hideVotes': t.Optional(t.Boolean()),
    'prefs/invitations': t.Optional(t.String()),
    'prefs/voting': t.Optional(t.String()),
    'prefs/comments': t.Optional(t.String()),
    'prefs/background': t.Optional(t.String()),
    'prefs/cardAging': t.Optional(t.String()),
    'prefs/calendarFeedEnabled': t.Optional(t.Boolean()),
  }),
  deleteBoardsIdParams: t.Object({ boardId: t.String() }),
  getBoardsIdFieldParams: t.Object({ boardId: t.String(), field: t.String() }),
  getBoardsIdActionsParams: t.Object({ boardId: t.String() }),
  getBoardsIdActionsQuery: t.Object({
    fields: t.Optional(ActionSchema),
    filter: t.Optional(t.String()),
    format: t.Optional(t.String({ default: 'list' })),
    idModels: t.Optional(t.String()),
    limit: t.Optional(t.Number({ default: 50 })),
    member: t.Optional(t.Boolean({ default: true })),
    member_fields: t.Optional(
      t.String({
        default:
          'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
      }),
    ),
    memberCreator: t.Optional(t.Boolean({ default: true })),
    memberCreator_fields: t.Optional(
      t.String({
        default:
          'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
      }),
    ),
    page: t.Optional(t.Number({ default: 0 })),
    reactions: t.Optional(t.Boolean()),
    before: t.Optional(t.String()),
    since: t.Optional(t.String()),
  }),
  getBoardsIdBoardstarsParams: t.Object({ boardId: t.String() }),
  getBoardsIdBoardstarsQuery: t.Object({ filter: t.Optional(t.String({ default: 'mine' })) }),
  getBoardsIdBoardstarsResponse200: t.Array(BoardStarsSchema),
  boardsIdChecklistsParams: t.Object({ boardId: t.String() }),
  getBoardsIdCardsParams: t.Object({ boardId: t.String() }),
  getBoardsIdCardsFilterParams: t.Object({
    boardId: t.String(),
    filter: t.UnionEnum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible'], {
      default: undefined,
    }),
  }),
  getBoardsIdCustomfieldsParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getBoardsIdCustomfieldsResponse200: t.Array(CustomFieldSchema),
  getBoardsIdLabelsParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getBoardsIdLabelsQuery: t.Object({
    fields: t.Optional(LabelSchema),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 1000, default: 50 })),
  }),
  postBoardsIdLabelsParams: t.Object({ boardId: t.String() }),
  postBoardsIdLabelsQuery: t.Object({ name: t.String(), color: t.String() }),
  getBoardsIdListsParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getBoardsIdListsQuery: t.Object({
    cards: t.Optional(t.UnionEnum(['all', 'closed', 'none', 'open'], { default: undefined })),
    card_fields: t.Optional(t.String({ default: 'all' })),
    filter: t.Optional(t.UnionEnum(['all', 'closed', 'none', 'open'], { default: undefined })),
    fields: t.Optional(t.String({ default: 'all' })),
  }),
  getBoardsIdListsResponse200: t.Array(TrelloListSchema),
  postBoardsIdListsParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postBoardsIdListsQuery: t.Object({
    name: t.String(),
    pos: t.Optional(t.String({ default: 'top' })),
  }),
  getBoardsIdListsFilterParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    filter: t.UnionEnum(['all', 'closed', 'none', 'open'], { default: undefined }),
  }),
  getBoardsIdMembersParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putBoardsIdMembersParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putBoardsIdMembersQuery: t.Object({
    email: t.String({ format: 'email' }),
    type: t.Optional(t.UnionEnum(['admin', 'normal', 'observer'], { default: 'normal' })),
  }),
  putBoardsIdMembersBody: t.Object({
    fullName: t.Optional(
      t.String({
        description:
          'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
      }),
    ),
  }),
  putBoardsIdMembersIdmemberParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMember: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putBoardsIdMembersIdmemberQuery: t.Object({
    type: t.UnionEnum(['admin', 'normal', 'observer'], { default: undefined }),
    allowBillableGuest: t.Optional(t.Boolean({ default: false })),
  }),
  boardsidmembersidmemberParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMember: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putBoardsIdMembershipsIdmembershipParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMembership: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putBoardsIdMembershipsIdmembershipQuery: t.Object({
    type: t.UnionEnum(['admin', 'normal', 'observer'], { default: undefined }),
    member_fields: t.Optional(
      t.UnionEnum(
        [
          'all',
          'avatarHash',
          'bio',
          'bioData',
          'confirmed',
          'fullName',
          'idPremOrgsAdmin',
          'initials',
          'memberType',
          'products',
          'status',
          'url',
          'username',
        ],
        { default: 'fullName, username' },
      ),
    ),
  }),
  putBoardsIdMyprefsEmailpositionParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putBoardsIdMyprefsEmailpositionQuery: t.Object({
    value: t.UnionEnum(['bottom', 'top'], { default: undefined }),
  }),
  putBoardsIdMyprefsIdemaillistParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putBoardsIdMyprefsIdemaillistQuery: t.Object({
    value: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putBoardsIdMyPrefsShowsidebarParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putBoardsIdMyPrefsShowsidebarQuery: t.Object({ value: t.Boolean() }),
  putBoardsIdMyPrefsShowsidebaractivityParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putBoardsIdMyPrefsShowsidebaractivityQuery: t.Object({ value: t.Boolean() }),
  putBoardsIdMyPrefsShowsidebarboardactionsParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putBoardsIdMyPrefsShowsidebarboardactionsQuery: t.Object({ value: t.Boolean() }),
  putBoardsIdMyPrefsShowsidebarmembersParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putBoardsIdMyPrefsShowsidebarmembersQuery: t.Object({ value: t.Boolean() }),
  postBoardsQuery: t.Object({
    name: t.String({ minLength: 1, maxLength: 16384 }),
    defaultLabels: t.Optional(t.Boolean({ default: true })),
    defaultLists: t.Optional(t.Boolean({ default: true })),
    desc: t.Optional(t.String({ minLength: 0, maxLength: 16384 })),
    idOrganization: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    idBoardSource: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    keepFromSource: t.Optional(t.UnionEnum(['cards', 'none'], { default: 'none' })),
    powerUps: t.Optional(
      t.UnionEnum(['all', 'calendar', 'cardAging', 'recap', 'voting'], { default: undefined }),
    ),
    prefs_permissionLevel: t.Optional(
      t.UnionEnum(['org', 'private', 'public'], { default: 'private' }),
    ),
    prefs_voting: t.Optional(
      t.UnionEnum(['disabled', 'members', 'observers', 'org', 'public'], { default: 'disabled' }),
    ),
    prefs_comments: t.Optional(
      t.UnionEnum(['disabled', 'members', 'observers', 'org', 'public'], { default: 'members' }),
    ),
    prefs_invitations: t.Optional(t.UnionEnum(['members', 'admins'], { default: 'members' })),
    prefs_selfJoin: t.Optional(t.Boolean({ default: true })),
    prefs_cardCovers: t.Optional(t.Boolean({ default: true })),
    prefs_background: t.Optional(
      t.UnionEnum(['blue', 'orange', 'green', 'red', 'purple', 'pink', 'lime', 'sky', 'grey'], {
        default: 'blue',
      }),
    ),
    prefs_cardAging: t.Optional(t.UnionEnum(['pirate', 'regular'], { default: 'regular' })),
  }),
  postBoardsIdCalendarkeyGenerateParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postBoardsIdEmailkeyGenerateParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postBoardsIdIdtagsParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postBoardsIdIdtagsQuery: t.Object({
    value: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postBoardsIdMarkedasviewedParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getBoardsIdBoardpluginsParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getBoardsIdBoardpluginsResponse200: t.Array(PluginSchema),
  postBoardsIdBoardpluginsParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postBoardsIdBoardpluginsQuery: t.Object({
    idPlugin: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
  }),
  deleteBoardsIdBoardpluginsParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idPlugin: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getBoardIdPluginsParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getBoardIdPluginsQuery: t.Object({
    filter: t.Optional(t.UnionEnum(['enabled', 'available'], { default: 'enabled' })),
  }),
  postBoardsIdExportsParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postBoardsIdExportsQuery: t.Object({
    attachments: t.Optional(t.Boolean({ default: false })),
    attachment_age: t.Optional(t.Number({ minimum: 0, maximum: 3650, default: 0 })),
  }),
  getBoardsIdExportsIdexportParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idExport: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  deleteBoardsIdExportsIdexportParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idExport: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getBoardsIdExportsIdexportDownloadParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idExport: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getBoardsIdExportsMostrecentParams: t.Object({
    boardId: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
} as const

export type BoardsModel = { [k in keyof typeof BoardsModel]: UnwrapSchema<(typeof BoardsModel)[k]> }
