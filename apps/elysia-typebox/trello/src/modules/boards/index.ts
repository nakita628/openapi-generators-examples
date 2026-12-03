import { Elysia, t } from 'elysia'
import {
  ActionSchema,
  BoardSchema,
  BoardStarsSchema,
  CardAgingSchema,
  ColorSchema,
  CustomFieldSchema,
  ErrorSchema,
  ExportSchema,
  ImageDescriptorSchema,
  LabelSchema,
  LimitsSchema,
  LimitsObjectSchema,
  MembershipsSchema,
  PluginSchema,
  PrefsSchema,
  TrelloIDSchema,
  TrelloListSchema,
} from '../../components/schemas'
import { BoardsModel } from './model'

export const boards = new Elysia()
  .model({
    Action: ActionSchema,
    Board: BoardSchema,
    BoardStars: BoardStarsSchema,
    CardAging: CardAgingSchema,
    Color: ColorSchema,
    CustomField: CustomFieldSchema,
    Error: ErrorSchema,
    Export: ExportSchema,
    ImageDescriptor: ImageDescriptorSchema,
    Label: LabelSchema,
    Limits: LimitsSchema,
    LimitsObject: LimitsObjectSchema,
    Memberships: MembershipsSchema,
    Plugin: PluginSchema,
    Prefs: PrefsSchema,
    TrelloID: TrelloIDSchema,
    TrelloList: TrelloListSchema,
  })
  .get('/boards/:boardId/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdMembershipsParams,
    query: BoardsModel.getBoardsIdMembershipsQuery,
    response: { 200: 'Memberships' },
    detail: {
      tags: [],
      summary: 'Get Memberships of a Board',
      description: 'Get information about the memberships users have to the board.',
      operationId: 'get-boards-id-memberships',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/boards/:boardId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdParams,
    query: BoardsModel.getBoardsIdQuery,
    response: { 200: 'Board', 401: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Get a Board',
      description: 'Request a single board.',
      operationId: 'get-boards-id',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .put('/boards/:boardId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.putBoardsIdParams,
    query: BoardsModel.putBoardsIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update a Board',
      description: 'Update an existing board by id',
      operationId: 'put-boards-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .delete('/boards/:boardId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.deleteBoardsIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete a Board',
      description: 'Delete a board.',
      operationId: 'delete-boards-id',
      security: [{ OAuth2: ['read:organization:trello', 'write:board:trello'] }],
    },
  })
  .get('/boards/:boardId/:field', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdFieldParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get a field on a Board',
      description: 'Get a single, specific field on a board',
      operationId: 'get-boards-id-field',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/boards/:boardId/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdActionsParams,
    query: BoardsModel.getBoardsIdActionsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Actions of a Board',
      description:
        'Get all of the actions of a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      operationId: 'get-boards-id-actions',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/boards/:boardId/boardStars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdBoardstarsParams,
    query: BoardsModel.getBoardsIdBoardstarsQuery,
    response: { 200: BoardsModel.getBoardsIdBoardstarsResponse200 },
    detail: {
      tags: [],
      summary: 'Get boardStars on a Board',
      operationId: 'get-boards-id-boardstars',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/boards/:boardId/checklists', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.boardsIdChecklistsParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Checklists on a Board',
      description: 'Get all of the checklists on a Board.',
      operationId: 'boards-id-checklists',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/boards/:boardId/cards', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdCardsParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Cards on a Board',
      description:
        'Get all of the open Cards on a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      operationId: 'get-boards-id-cards',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/boards/:boardId/cards/:filter', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdCardsFilterParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get filtered Cards on a Board',
      description:
        'Get the Cards on a Board that match a given filter. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      operationId: 'get-boards-id-cards-filter',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/boards/:boardId/customFields', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdCustomfieldsParams,
    response: { 200: BoardsModel.getBoardsIdCustomfieldsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Custom Fields for Board',
      description: 'Get the Custom Field Definitions that exist on a board.',
      operationId: 'get-boards-id-customfields',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/boards/:boardId/labels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdLabelsParams,
    query: BoardsModel.getBoardsIdLabelsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Labels on a Board',
      description: 'Get all of the Labels on a Board.',
      operationId: 'get-boards-id-labels',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .post('/boards/:boardId/labels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.postBoardsIdLabelsParams,
    query: BoardsModel.postBoardsIdLabelsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create a Label on a Board',
      description: 'Create a new Label on a Board.',
      operationId: 'post-boards-id-labels',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/boards/:boardId/lists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdListsParams,
    query: BoardsModel.getBoardsIdListsQuery,
    response: { 200: BoardsModel.getBoardsIdListsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Lists on a Board',
      description: 'Get the Lists on a Board',
      operationId: 'get-boards-id-lists',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .post('/boards/:boardId/lists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.postBoardsIdListsParams,
    query: BoardsModel.postBoardsIdListsQuery,
    response: { 200: 'TrelloList' },
    detail: {
      tags: [],
      summary: 'Create a List on a Board',
      description: 'Create a new List on a Board.',
      operationId: 'post-boards-id-lists',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/boards/:boardId/lists/:filter', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdListsFilterParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get filtered Lists on a Board',
      operationId: 'get-boards-id-lists-filter',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/boards/:boardId/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdMembersParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get the Members of a Board',
      description: 'Get the Members for a board',
      operationId: 'get-boards-id-members',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .put('/boards/:boardId/members', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.putBoardsIdMembersParams,
    query: BoardsModel.putBoardsIdMembersQuery,
    body: BoardsModel.putBoardsIdMembersBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Invite Member to Board via email',
      description: 'Invite a Member to a Board via their email address.',
      operationId: 'put-boards-id-members',
      security: [{ OAuth2: ['write:board:membership:trello'] }],
    },
  })
  .put('/boards/:boardId/members/:idMember', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.putBoardsIdMembersIdmemberParams,
    query: BoardsModel.putBoardsIdMembersIdmemberQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Add a Member to a Board',
      description: 'Add a member to the board.',
      operationId: 'put-boards-id-members-idmember',
      security: [{ OAuth2: ['write:board:membership:trello'] }],
    },
  })
  .delete('/boards/:boardId/members/:idMember', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.boardsidmembersidmemberParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Remove Member from Board',
      operationId: 'boardsidmembersidmember',
      security: [{ OAuth2: ['write:board:membership:trello'] }],
    },
  })
  .put('/boards/:boardId/memberships/:idMembership', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.putBoardsIdMembershipsIdmembershipParams,
    query: BoardsModel.putBoardsIdMembershipsIdmembershipQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update Membership of Member on a Board',
      description: 'Update an existing board by id',
      operationId: 'put-boards-id-memberships-idmembership',
      security: [{ OAuth2: ['write:board:membership:trello'] }],
    },
  })
  .put('/boards/:boardId/myPrefs/emailPosition', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.putBoardsIdMyprefsEmailpositionParams,
    query: BoardsModel.putBoardsIdMyprefsEmailpositionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update emailPosition Pref on a Board',
      description: 'Update emailPosition Pref on a Board',
      operationId: 'put-boards-id-myprefs-emailposition',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .put('/boards/:boardId/myPrefs/idEmailList', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.putBoardsIdMyprefsIdemaillistParams,
    query: BoardsModel.putBoardsIdMyprefsIdemaillistQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update idEmailList Pref on a Board',
      description: 'Change the default list that email-to-board cards are created in.',
      operationId: 'put-boards-id-myprefs-idemaillist',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .put('/boards/:boardId/myPrefs/showSidebar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.putBoardsIdMyPrefsShowsidebarParams,
    query: BoardsModel.putBoardsIdMyPrefsShowsidebarQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update showSidebar Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebar',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .put('/boards/:boardId/myPrefs/showSidebarActivity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.putBoardsIdMyPrefsShowsidebaractivityParams,
    query: BoardsModel.putBoardsIdMyPrefsShowsidebaractivityQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update showSidebarActivity Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebaractivity',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .put('/boards/:boardId/myPrefs/showSidebarBoardActions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.putBoardsIdMyPrefsShowsidebarboardactionsParams,
    query: BoardsModel.putBoardsIdMyPrefsShowsidebarboardactionsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update showSidebarBoardActions Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebarboardactions',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .put('/boards/:boardId/myPrefs/showSidebarMembers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.putBoardsIdMyPrefsShowsidebarmembersParams,
    query: BoardsModel.putBoardsIdMyPrefsShowsidebarmembersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update showSidebarMembers Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebarmembers',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .post('/boards', ({ query }) => { throw new Error('Not implemented') }, {
    query: BoardsModel.postBoardsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create a Board',
      description: 'Create a new board.',
      operationId: 'post-boards',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .post('/boards/:boardId/calendarKey/generate', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.postBoardsIdCalendarkeyGenerateParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create a calendarKey for a Board',
      description: 'Create a new board.',
      operationId: 'post-boards-id-calendarkey-generate',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .post('/boards/:boardId/emailKey/generate', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.postBoardsIdEmailkeyGenerateParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create a emailKey for a Board',
      operationId: 'post-boards-id-emailkey-generate',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .post('/boards/:boardId/idTags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.postBoardsIdIdtagsParams,
    query: BoardsModel.postBoardsIdIdtagsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create a Tag for a Board',
      operationId: 'post-boards-id-idtags',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .post('/boards/:boardId/markAsViewed', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.postBoardsIdMarkedasviewedParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Mark Board as viewed',
      operationId: 'post-boards-id-markedasviewed',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/boards/:boardId/boardPlugins', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdBoardpluginsParams,
    response: { 200: BoardsModel.getBoardsIdBoardpluginsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Enabled Power-Ups on Board',
      description: 'Get the enabled Power-Ups on a board',
      operationId: 'get-boards-id-boardplugins',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .post('/boards/:boardId/boardPlugins', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.postBoardsIdBoardpluginsParams,
    query: BoardsModel.postBoardsIdBoardpluginsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Enable a Power-Up on a Board',
      description: 'Enable a Power-Up on a Board',
      operationId: 'post-boards-id-boardplugins',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .delete('/boards/:boardId/boardPlugins/:idPlugin', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.deleteBoardsIdBoardpluginsParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Disable a Power-Up on a Board',
      description: 'Disable a Power-Up on a board',
      operationId: 'delete-boards-id-boardplugins',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/boards/:boardId/plugins', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardIdPluginsParams,
    query: BoardsModel.getBoardIdPluginsQuery,
    response: { 200: 'Plugin' },
    detail: {
      tags: [],
      summary: 'Get Power-Ups on a Board',
      description: 'List the Power-Ups on a board',
      operationId: 'get-board-id-plugins',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .post('/boards/:boardId/exports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.postBoardsIdExportsParams,
    query: BoardsModel.postBoardsIdExportsQuery,
    response: { 200: 'Export' },
    detail: {
      tags: [],
      summary: 'Create an Export for a Board',
      description:
        'Kick off an export of a board. Only one export may be in progress for a board at a time.',
      operationId: 'post-boards-id-exports',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/boards/:boardId/exports/:idExport', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdExportsIdexportParams,
    response: { 200: 'Export' },
    detail: {
      tags: [],
      summary: 'Get an Export for a Board',
      description: 'Get the status of a board export',
      operationId: 'get-boards-id-exports-idexport',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .delete('/boards/:boardId/exports/:idExport', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.deleteBoardsIdExportsIdexportParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Delete an Export for a Board',
      description: 'Soft-delete a board export',
      operationId: 'delete-boards-id-exports-idexport',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/boards/:boardId/exports/:idExport/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdExportsIdexportDownloadParams,
    response: { 302: t.Void(), 400: t.Void() },
    detail: {
      tags: [],
      summary: 'Download an Export for a Board',
      description:
        'Download the exported file. Redirects to the file location if the export is ready, or errors if it is not.',
      operationId: 'get-boards-id-exports-idexport-download',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .get('/boards/:boardId/exports/mostRecent', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsIdExportsMostrecentParams,
    response: { 200: 'Export', 404: t.Void() },
    detail: {
      tags: [],
      summary: "Get a Board's Most Recent Export",
      description: 'Get the most recent successful export for a board',
      operationId: 'get-boards-id-exports-mostrecent',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
