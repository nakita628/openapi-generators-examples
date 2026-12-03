import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionSchema,
  BoardSchema,
  BoardStarsSchema,
  CustomFieldSchema,
  ExportSchema,
  LabelSchema,
  MemberFieldsSchema,
  MembershipsSchema,
  PluginSchema,
  TrelloIDSchema,
  TrelloListSchema,
  ViewFilterSchema,
} from '../components'

const t = initTRPC.create()

export const boardsRouter = t.router({
  getBoardsIdMemberships: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'filter?': "'admins' | 'all' | 'none' | 'normal'",
        'activity?': 'boolean',
        'orgMemberType?': 'boolean',
        'member?': 'boolean',
        'member_fields?': MemberFieldsSchema,
      }),
    )
    .output(MembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsId: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'actions?': 'string',
        'boardStars?': 'string',
        'cards?': 'string',
        'card_pluginData?': 'boolean',
        'checklists?': 'string',
        'customFields?': 'boolean',
        'fields?': 'string',
        'labels?': 'string',
        'lists?': 'string',
        'members?': 'string',
        'memberships?': 'string',
        'pluginData?': 'boolean',
        'organization?': 'boolean',
        'organization_pluginData?': 'boolean',
        'myPrefs?': 'boolean',
        'tags?': 'boolean',
      }),
    )
    .output(BoardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsId: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'name?': 'string',
        'desc?': 'string',
        'closed?': 'boolean',
        'subscribed?': TrelloIDSchema,
        'idOrganization?': 'string',
        'prefs/permissionLevel?': 'string',
        'prefs/selfJoin?': 'boolean',
        'prefs/cardCovers?': 'boolean',
        'prefs/hideVotes?': 'boolean',
        'prefs/invitations?': 'string',
        'prefs/voting?': 'string',
        'prefs/comments?': 'string',
        'prefs/background?': 'string',
        'prefs/cardAging?': 'string',
        'prefs/calendarFeedEnabled?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsIdField: t.procedure.input(type({ id: 'string', field: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsBoardIdActions: t.procedure
    .input(
      type({
        boardId: 'string',
        'fields?': ActionSchema,
        'filter?': 'string',
        'format?': 'string',
        'idModels?': 'string',
        'limit?': 'number',
        'member?': 'boolean',
        'member_fields?': 'string',
        'memberCreator?': 'boolean',
        'memberCreator_fields?': 'string',
        'page?': 'number',
        'reactions?': 'boolean',
        'before?': 'string',
        'since?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsBoardIdBoardStars: t.procedure
    .input(type({ boardId: 'string', 'filter?': 'string' }))
    .output(type(BoardStarsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdChecklists: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsIdCards: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsIdCardsFilter: t.procedure
    .input(
      type({
        id: 'string',
        filter: "'all' | 'closed' | 'complete' | 'incomplete' | 'none' | 'open' | 'visible'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdCustomFields: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(type(CustomFieldSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdLabels: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'fields?': LabelSchema,
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1000',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdLabels: t.procedure
    .input(type({ id: 'string', name: 'string', color: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdLists: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'cards?': ViewFilterSchema,
        'card_fields?': 'string',
        'filter?': ViewFilterSchema,
        'fields?': 'string',
      }),
    )
    .output(type(TrelloListSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdLists: t.procedure
    .input(type({ id: TrelloIDSchema, name: 'string', 'pos?': 'string' }))
    .output(TrelloListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdListsFilter: t.procedure
    .input(type({ id: TrelloIDSchema, filter: ViewFilterSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdMembers: t.procedure.input(type({ id: TrelloIDSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBoardsIdMembers: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        email: 'string.email',
        'type?': "'admin' | 'normal' | 'observer'",
        'fullName?': type('string').describe(
          'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMembersIdMember: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        idMember: TrelloIDSchema,
        type: "'admin' | 'normal' | 'observer'",
        'allowBillableGuest?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdMembersIdMember: t.procedure
    .input(type({ id: TrelloIDSchema, idMember: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMembershipsIdMembership: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        idMembership: TrelloIDSchema,
        type: "'admin' | 'normal' | 'observer'",
        'member_fields?':
          "'all' | 'avatarHash' | 'bio' | 'bioData' | 'confirmed' | 'fullName' | 'idPremOrgsAdmin' | 'initials' | 'memberType' | 'products' | 'status' | 'url' | 'username'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsEmailPosition: t.procedure
    .input(type({ id: TrelloIDSchema, value: "'bottom' | 'top'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsIdEmailList: t.procedure
    .input(type({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebar: t.procedure
    .input(type({ id: TrelloIDSchema, value: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebarActivity: t.procedure
    .input(type({ id: TrelloIDSchema, value: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebarBoardActions: t.procedure
    .input(type({ id: TrelloIDSchema, value: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBoardsIdMyPrefsShowSidebarMembers: t.procedure
    .input(type({ id: TrelloIDSchema, value: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoards: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'defaultLabels?': 'boolean',
        'defaultLists?': 'boolean',
        'desc?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'idOrganization?': TrelloIDSchema,
        'idBoardSource?': TrelloIDSchema,
        'keepFromSource?': "'cards' | 'none'",
        'powerUps?': "'all' | 'calendar' | 'cardAging' | 'recap' | 'voting'",
        'prefs_permissionLevel?': "'org' | 'private' | 'public'",
        'prefs_voting?': "'disabled' | 'members' | 'observers' | 'org' | 'public'",
        'prefs_comments?': "'disabled' | 'members' | 'observers' | 'org' | 'public'",
        'prefs_invitations?': "'members' | 'admins'",
        'prefs_selfJoin?': 'boolean',
        'prefs_cardCovers?': 'boolean',
        'prefs_background?':
          "'blue' | 'orange' | 'green' | 'red' | 'purple' | 'pink' | 'lime' | 'sky' | 'grey'",
        'prefs_cardAging?': "'pirate' | 'regular'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdCalendarKeyGenerate: t.procedure.input(type({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBoardsIdEmailKeyGenerate: t.procedure.input(type({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBoardsIdIdTags: t.procedure
    .input(type({ id: TrelloIDSchema, value: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdMarkAsViewed: t.procedure.input(type({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBoardsIdBoardPlugins: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(type(PluginSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdBoardPlugins: t.procedure
    .input(type({ id: TrelloIDSchema, 'idPlugin?': TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdBoardPluginsIdPlugin: t.procedure
    .input(type({ id: TrelloIDSchema, idPlugin: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdPlugins: t.procedure
    .input(type({ id: TrelloIDSchema, 'filter?': "'enabled' | 'available'" }))
    .output(PluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBoardsIdExports: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'attachments?': 'boolean',
        'attachment_age?': 'number >= 0 & number <= 3650',
      }),
    )
    .output(ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdExportsIdExport: t.procedure
    .input(type({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
    .output(ExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBoardsIdExportsIdExport: t.procedure
    .input(type({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdExportsIdExportDownload: t.procedure
    .input(type({ id: TrelloIDSchema, idExport: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBoardsIdExportsMostRecent: t.procedure
    .input(type({ id: TrelloIDSchema }))
    .output(ExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
