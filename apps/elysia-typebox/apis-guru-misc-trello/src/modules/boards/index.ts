import { Elysia, t } from 'elysia'
import {
  BoardsSchema,
  BoardsChecklistsSchema,
  BoardsClosedSchema,
  BoardsDescSchema,
  BoardsIdOrganizationSchema,
  BoardsLabelsSchema,
  BoardsListsSchema,
  BoardsMembersSchema,
  BoardsMembershipsSchema,
  BoardsNameSchema,
  BoardsPowerUpsSchema,
  BoardsSubscribedSchema,
  LabelNamesBlueSchema,
  LabelNamesGreenSchema,
  LabelNamesOrangeSchema,
  LabelNamesPurpleSchema,
  LabelNamesRedSchema,
  LabelNamesYellowSchema,
  MyPrefsEmailPositionSchema,
  MyPrefsIdEmailListSchema,
  MyPrefsShowListGuideSchema,
  MyPrefsShowSidebarSchema,
  MyPrefsShowSidebarActivitySchema,
  MyPrefsShowSidebarBoardActionsSchema,
  MyPrefsShowSidebarMembersSchema,
  PrefsBackgroundSchema,
  PrefsCalendarFeedEnabledSchema,
  PrefsCardAgingSchema,
  PrefsCardCoversSchema,
  PrefsCommentsSchema,
  PrefsInvitationsSchema,
  PrefsPermissionLevelSchema,
  PrefsSelfJoinSchema,
  PrefsVotingSchema,
} from '../../components/schemas'
import { BoardsModel } from './model'

export const boards = new Elysia()
  .model({
    Boards: BoardsSchema,
    BoardsChecklists: BoardsChecklistsSchema,
    BoardsClosed: BoardsClosedSchema,
    BoardsDesc: BoardsDescSchema,
    BoardsIdOrganization: BoardsIdOrganizationSchema,
    BoardsLabels: BoardsLabelsSchema,
    BoardsLists: BoardsListsSchema,
    BoardsMembers: BoardsMembersSchema,
    BoardsMemberships: BoardsMembershipsSchema,
    BoardsName: BoardsNameSchema,
    BoardsPowerUps: BoardsPowerUpsSchema,
    BoardsSubscribed: BoardsSubscribedSchema,
    LabelNamesBlue: LabelNamesBlueSchema,
    LabelNamesGreen: LabelNamesGreenSchema,
    LabelNamesOrange: LabelNamesOrangeSchema,
    LabelNamesPurple: LabelNamesPurpleSchema,
    LabelNamesRed: LabelNamesRedSchema,
    LabelNamesYellow: LabelNamesYellowSchema,
    MyPrefsEmailPosition: MyPrefsEmailPositionSchema,
    MyPrefsIdEmailList: MyPrefsIdEmailListSchema,
    MyPrefsShowListGuide: MyPrefsShowListGuideSchema,
    MyPrefsShowSidebar: MyPrefsShowSidebarSchema,
    MyPrefsShowSidebarActivity: MyPrefsShowSidebarActivitySchema,
    MyPrefsShowSidebarBoardActions: MyPrefsShowSidebarBoardActionsSchema,
    MyPrefsShowSidebarMembers: MyPrefsShowSidebarMembersSchema,
    PrefsBackground: PrefsBackgroundSchema,
    PrefsCalendarFeedEnabled: PrefsCalendarFeedEnabledSchema,
    PrefsCardAging: PrefsCardAgingSchema,
    PrefsCardCovers: PrefsCardCoversSchema,
    PrefsComments: PrefsCommentsSchema,
    PrefsInvitations: PrefsInvitationsSchema,
    PrefsPermissionLevel: PrefsPermissionLevelSchema,
    PrefsSelfJoin: PrefsSelfJoinSchema,
    PrefsVoting: PrefsVotingSchema,
  })
  .post('/boards', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BoardsModel.addBoardsQuery,
    body: 'Boards',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'addBoards()',
      operationId: 'addBoards',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsByIdBoardParams,
    query: BoardsModel.getBoardsByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsByIdBoard()',
      operationId: 'getBoardsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsByIdBoardParams,
    query: BoardsModel.updateBoardsByIdBoardQuery,
    body: 'Boards',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsByIdBoard()',
      operationId: 'updateBoardsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsActionsByIdBoardParams,
    query: BoardsModel.getBoardsActionsByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsActionsByIdBoard()',
      operationId: 'getBoardsActionsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/boardStars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsBoardStarsByIdBoardParams,
    query: BoardsModel.getBoardsBoardStarsByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsBoardStarsByIdBoard()',
      operationId: 'getBoardsBoardStarsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/boards/:idBoard/calendarKey/generate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.addBoardsCalendarKeyGenerateByIdBoardParams,
    query: BoardsModel.addBoardsCalendarKeyGenerateByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'addBoardsCalendarKeyGenerateByIdBoard()',
      operationId: 'addBoardsCalendarKeyGenerateByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/cards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsCardsByIdBoardParams,
    query: BoardsModel.getBoardsCardsByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsCardsByIdBoard()',
      operationId: 'getBoardsCardsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/cards/:filter', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsCardsByIdBoardByFilterParams,
    query: BoardsModel.getBoardsCardsByIdBoardByFilterQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsCardsByIdBoardByFilter()',
      operationId: 'getBoardsCardsByIdBoardByFilter',
    },
  })
  .get('/boards/:idBoard/cards/:filter', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsCardsByIdBoardByIdCardParams,
    query: BoardsModel.getBoardsCardsByIdBoardByIdCardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsCardsByIdBoardByIdCard()',
      operationId: 'getBoardsCardsByIdBoardByIdCard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/checklists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsChecklistsByIdBoardParams,
    query: BoardsModel.getBoardsChecklistsByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsChecklistsByIdBoard()',
      operationId: 'getBoardsChecklistsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/boards/:idBoard/checklists', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.addBoardsChecklistsByIdBoardParams,
    query: BoardsModel.addBoardsChecklistsByIdBoardQuery,
    body: 'BoardsChecklists',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'addBoardsChecklistsByIdBoard()',
      operationId: 'addBoardsChecklistsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/closed', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsClosedByIdBoardParams,
    query: BoardsModel.updateBoardsClosedByIdBoardQuery,
    body: 'BoardsClosed',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsClosedByIdBoard()',
      operationId: 'updateBoardsClosedByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/deltas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsDeltasByIdBoardParams,
    query: BoardsModel.getBoardsDeltasByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsDeltasByIdBoard()',
      operationId: 'getBoardsDeltasByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/desc', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsDescByIdBoardParams,
    query: BoardsModel.updateBoardsDescByIdBoardQuery,
    body: 'BoardsDesc',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsDescByIdBoard()',
      operationId: 'updateBoardsDescByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/boards/:idBoard/emailKey/generate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.addBoardsEmailKeyGenerateByIdBoardParams,
    query: BoardsModel.addBoardsEmailKeyGenerateByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'addBoardsEmailKeyGenerateByIdBoard()',
      operationId: 'addBoardsEmailKeyGenerateByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/idOrganization', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsIdOrganizationByIdBoardParams,
    query: BoardsModel.updateBoardsIdOrganizationByIdBoardQuery,
    body: 'BoardsIdOrganization',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsIdOrganizationByIdBoard()',
      operationId: 'updateBoardsIdOrganizationByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/labelNames/blue', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsLabelNamesBlueByIdBoardParams,
    query: BoardsModel.updateBoardsLabelNamesBlueByIdBoardQuery,
    body: 'LabelNamesBlue',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsLabelNamesBlueByIdBoard()',
      operationId: 'updateBoardsLabelNamesBlueByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/labelNames/green', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsLabelNamesGreenByIdBoardParams,
    query: BoardsModel.updateBoardsLabelNamesGreenByIdBoardQuery,
    body: 'LabelNamesGreen',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsLabelNamesGreenByIdBoard()',
      operationId: 'updateBoardsLabelNamesGreenByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/labelNames/orange', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsLabelNamesOrangeByIdBoardParams,
    query: BoardsModel.updateBoardsLabelNamesOrangeByIdBoardQuery,
    body: 'LabelNamesOrange',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsLabelNamesOrangeByIdBoard()',
      operationId: 'updateBoardsLabelNamesOrangeByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/labelNames/purple', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsLabelNamesPurpleByIdBoardParams,
    query: BoardsModel.updateBoardsLabelNamesPurpleByIdBoardQuery,
    body: 'LabelNamesPurple',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsLabelNamesPurpleByIdBoard()',
      operationId: 'updateBoardsLabelNamesPurpleByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/labelNames/red', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsLabelNamesRedByIdBoardParams,
    query: BoardsModel.updateBoardsLabelNamesRedByIdBoardQuery,
    body: 'LabelNamesRed',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsLabelNamesRedByIdBoard()',
      operationId: 'updateBoardsLabelNamesRedByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/labelNames/yellow', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsLabelNamesYellowByIdBoardParams,
    query: BoardsModel.updateBoardsLabelNamesYellowByIdBoardQuery,
    body: 'LabelNamesYellow',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsLabelNamesYellowByIdBoard()',
      operationId: 'updateBoardsLabelNamesYellowByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/labels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsLabelsByIdBoardParams,
    query: BoardsModel.getBoardsLabelsByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsLabelsByIdBoard()',
      operationId: 'getBoardsLabelsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/boards/:idBoard/labels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.addBoardsLabelsByIdBoardParams,
    query: BoardsModel.addBoardsLabelsByIdBoardQuery,
    body: 'BoardsLabels',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'addBoardsLabelsByIdBoard()',
      operationId: 'addBoardsLabelsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/labels/:idLabel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsLabelsByIdBoardByIdLabelParams,
    query: BoardsModel.getBoardsLabelsByIdBoardByIdLabelQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsLabelsByIdBoardByIdLabel()',
      operationId: 'getBoardsLabelsByIdBoardByIdLabel',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/lists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsListsByIdBoardParams,
    query: BoardsModel.getBoardsListsByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsListsByIdBoard()',
      operationId: 'getBoardsListsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/boards/:idBoard/lists', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.addBoardsListsByIdBoardParams,
    query: BoardsModel.addBoardsListsByIdBoardQuery,
    body: 'BoardsLists',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'addBoardsListsByIdBoard()',
      operationId: 'addBoardsListsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/lists/:filter', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsListsByIdBoardByFilterParams,
    query: BoardsModel.getBoardsListsByIdBoardByFilterQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsListsByIdBoardByFilter()',
      operationId: 'getBoardsListsByIdBoardByFilter',
    },
  })
  .post('/boards/:idBoard/markAsViewed', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.addBoardsMarkAsViewedByIdBoardParams,
    query: BoardsModel.addBoardsMarkAsViewedByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'addBoardsMarkAsViewedByIdBoard()',
      operationId: 'addBoardsMarkAsViewedByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsMembersByIdBoardParams,
    query: BoardsModel.getBoardsMembersByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsMembersByIdBoard()',
      operationId: 'getBoardsMembersByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/members', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsMembersByIdBoardParams,
    query: BoardsModel.updateBoardsMembersByIdBoardQuery,
    body: 'BoardsMembers',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsMembersByIdBoard()',
      operationId: 'updateBoardsMembersByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/members/:idMember', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsMembersByIdBoardByFilterParams,
    query: BoardsModel.getBoardsMembersByIdBoardByFilterQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsMembersByIdBoardByFilter()',
      operationId: 'getBoardsMembersByIdBoardByFilter',
    },
  })
  .put('/boards/:idBoard/members/:idMember', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsMembersByIdBoardByIdMemberParams,
    query: BoardsModel.updateBoardsMembersByIdBoardByIdMemberQuery,
    body: 'BoardsMembers',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsMembersByIdBoardByIdMember()',
      operationId: 'updateBoardsMembersByIdBoardByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/boards/:idBoard/members/:idMember', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.deleteBoardsMembersByIdBoardByIdMemberParams,
    query: BoardsModel.deleteBoardsMembersByIdBoardByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'deleteBoardsMembersByIdBoardByIdMember()',
      operationId: 'deleteBoardsMembersByIdBoardByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/members/:idMember/cards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsMembersCardsByIdBoardByIdMemberParams,
    query: BoardsModel.getBoardsMembersCardsByIdBoardByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsMembersCardsByIdBoardByIdMember()',
      operationId: 'getBoardsMembersCardsByIdBoardByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/membersInvited', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsMembersInvitedByIdBoardParams,
    query: BoardsModel.getBoardsMembersInvitedByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsMembersInvitedByIdBoard()',
      operationId: 'getBoardsMembersInvitedByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/membersInvited/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsMembersInvitedByIdBoardByFieldParams,
    query: BoardsModel.getBoardsMembersInvitedByIdBoardByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsMembersInvitedByIdBoardByField()',
      operationId: 'getBoardsMembersInvitedByIdBoardByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsMembershipsByIdBoardParams,
    query: BoardsModel.getBoardsMembershipsByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsMembershipsByIdBoard()',
      operationId: 'getBoardsMembershipsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/memberships/:idMembership', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsMembershipsByIdBoardByIdMembershipParams,
    query: BoardsModel.getBoardsMembershipsByIdBoardByIdMembershipQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsMembershipsByIdBoardByIdMembership()',
      operationId: 'getBoardsMembershipsByIdBoardByIdMembership',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/memberships/:idMembership', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsMembershipsByIdBoardByIdMembershipParams,
    query: BoardsModel.updateBoardsMembershipsByIdBoardByIdMembershipQuery,
    body: 'BoardsMemberships',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsMembershipsByIdBoardByIdMembership()',
      operationId: 'updateBoardsMembershipsByIdBoardByIdMembership',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/myPrefs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsMyPrefsByIdBoardParams,
    query: BoardsModel.getBoardsMyPrefsByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsMyPrefsByIdBoard()',
      operationId: 'getBoardsMyPrefsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/myPrefs/emailPosition', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsMyPrefsEmailPositionByIdBoardParams,
    query: BoardsModel.updateBoardsMyPrefsEmailPositionByIdBoardQuery,
    body: 'MyPrefsEmailPosition',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsMyPrefsEmailPositionByIdBoard()',
      operationId: 'updateBoardsMyPrefsEmailPositionByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/myPrefs/idEmailList', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsMyPrefsIdEmailListByIdBoardParams,
    query: BoardsModel.updateBoardsMyPrefsIdEmailListByIdBoardQuery,
    body: 'MyPrefsIdEmailList',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsMyPrefsIdEmailListByIdBoard()',
      operationId: 'updateBoardsMyPrefsIdEmailListByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/myPrefs/showListGuide', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsMyPrefsShowListGuideByIdBoardParams,
    query: BoardsModel.updateBoardsMyPrefsShowListGuideByIdBoardQuery,
    body: 'MyPrefsShowListGuide',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsMyPrefsShowListGuideByIdBoard()',
      operationId: 'updateBoardsMyPrefsShowListGuideByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/myPrefs/showSidebar', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsMyPrefsShowSidebarByIdBoardParams,
    query: BoardsModel.updateBoardsMyPrefsShowSidebarByIdBoardQuery,
    body: 'MyPrefsShowSidebar',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsMyPrefsShowSidebarByIdBoard()',
      operationId: 'updateBoardsMyPrefsShowSidebarByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/myPrefs/showSidebarActivity', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsMyPrefsShowSidebarActivityByIdBoardParams,
    query: BoardsModel.updateBoardsMyPrefsShowSidebarActivityByIdBoardQuery,
    body: 'MyPrefsShowSidebarActivity',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsMyPrefsShowSidebarActivityByIdBoard()',
      operationId: 'updateBoardsMyPrefsShowSidebarActivityByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/myPrefs/showSidebarBoardActions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsMyPrefsShowSidebarBoardActionsByIdBoardParams,
    query: BoardsModel.updateBoardsMyPrefsShowSidebarBoardActionsByIdBoardQuery,
    body: 'MyPrefsShowSidebarBoardActions',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsMyPrefsShowSidebarBoardActionsByIdBoard()',
      operationId: 'updateBoardsMyPrefsShowSidebarBoardActionsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/myPrefs/showSidebarMembers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsMyPrefsShowSidebarMembersByIdBoardParams,
    query: BoardsModel.updateBoardsMyPrefsShowSidebarMembersByIdBoardQuery,
    body: 'MyPrefsShowSidebarMembers',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsMyPrefsShowSidebarMembersByIdBoard()',
      operationId: 'updateBoardsMyPrefsShowSidebarMembersByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsNameByIdBoardParams,
    query: BoardsModel.updateBoardsNameByIdBoardQuery,
    body: 'BoardsName',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsNameByIdBoard()',
      operationId: 'updateBoardsNameByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/organization', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsOrganizationByIdBoardParams,
    query: BoardsModel.getBoardsOrganizationByIdBoardQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsOrganizationByIdBoard()',
      operationId: 'getBoardsOrganizationByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/organization/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsOrganizationByIdBoardByFieldParams,
    query: BoardsModel.getBoardsOrganizationByIdBoardByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsOrganizationByIdBoardByField()',
      operationId: 'getBoardsOrganizationByIdBoardByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/boards/:idBoard/powerUps', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.addBoardsPowerUpsByIdBoardParams,
    query: BoardsModel.addBoardsPowerUpsByIdBoardQuery,
    body: 'BoardsPowerUps',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'addBoardsPowerUpsByIdBoard()',
      operationId: 'addBoardsPowerUpsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/boards/:idBoard/powerUps/:powerUp', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.deleteBoardsPowerUpsByIdBoardByPowerUpParams,
    query: BoardsModel.deleteBoardsPowerUpsByIdBoardByPowerUpQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'deleteBoardsPowerUpsByIdBoardByPowerUp()',
      operationId: 'deleteBoardsPowerUpsByIdBoardByPowerUp',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/prefs/background', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsPrefsBackgroundByIdBoardParams,
    query: BoardsModel.updateBoardsPrefsBackgroundByIdBoardQuery,
    body: 'PrefsBackground',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsPrefsBackgroundByIdBoard()',
      operationId: 'updateBoardsPrefsBackgroundByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/prefs/calendarFeedEnabled', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsPrefsCalendarFeedEnabledByIdBoardParams,
    query: BoardsModel.updateBoardsPrefsCalendarFeedEnabledByIdBoardQuery,
    body: 'PrefsCalendarFeedEnabled',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsPrefsCalendarFeedEnabledByIdBoard()',
      operationId: 'updateBoardsPrefsCalendarFeedEnabledByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/prefs/cardAging', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsPrefsCardAgingByIdBoardParams,
    query: BoardsModel.updateBoardsPrefsCardAgingByIdBoardQuery,
    body: 'PrefsCardAging',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsPrefsCardAgingByIdBoard()',
      operationId: 'updateBoardsPrefsCardAgingByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/prefs/cardCovers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsPrefsCardCoversByIdBoardParams,
    query: BoardsModel.updateBoardsPrefsCardCoversByIdBoardQuery,
    body: 'PrefsCardCovers',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsPrefsCardCoversByIdBoard()',
      operationId: 'updateBoardsPrefsCardCoversByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/prefs/comments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsPrefsCommentsByIdBoardParams,
    query: BoardsModel.updateBoardsPrefsCommentsByIdBoardQuery,
    body: 'PrefsComments',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsPrefsCommentsByIdBoard()',
      operationId: 'updateBoardsPrefsCommentsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/prefs/invitations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsPrefsInvitationsByIdBoardParams,
    query: BoardsModel.updateBoardsPrefsInvitationsByIdBoardQuery,
    body: 'PrefsInvitations',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsPrefsInvitationsByIdBoard()',
      operationId: 'updateBoardsPrefsInvitationsByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/prefs/permissionLevel', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsPrefsPermissionLevelByIdBoardParams,
    query: BoardsModel.updateBoardsPrefsPermissionLevelByIdBoardQuery,
    body: 'PrefsPermissionLevel',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsPrefsPermissionLevelByIdBoard()',
      operationId: 'updateBoardsPrefsPermissionLevelByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/prefs/selfJoin', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsPrefsSelfJoinByIdBoardParams,
    query: BoardsModel.updateBoardsPrefsSelfJoinByIdBoardQuery,
    body: 'PrefsSelfJoin',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsPrefsSelfJoinByIdBoard()',
      operationId: 'updateBoardsPrefsSelfJoinByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/prefs/voting', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsPrefsVotingByIdBoardParams,
    query: BoardsModel.updateBoardsPrefsVotingByIdBoardQuery,
    body: 'PrefsVoting',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsPrefsVotingByIdBoard()',
      operationId: 'updateBoardsPrefsVotingByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/boards/:idBoard/subscribed', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.updateBoardsSubscribedByIdBoardParams,
    query: BoardsModel.updateBoardsSubscribedByIdBoardQuery,
    body: 'BoardsSubscribed',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'updateBoardsSubscribedByIdBoard()',
      operationId: 'updateBoardsSubscribedByIdBoard',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/boards/:idBoard/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BoardsModel.getBoardsByIdBoardByFieldParams,
    query: BoardsModel.getBoardsByIdBoardByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['board'],
      summary: 'getBoardsByIdBoardByField()',
      operationId: 'getBoardsByIdBoardByField',
    },
  })
