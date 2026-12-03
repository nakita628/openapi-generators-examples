import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
} from '../components'

export const boardsHandler = new Hono()
  .post(
    '/boards',
    describeRoute({
      operationId: 'addBoards',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addBoards()',
      tags: ['board'],
    }),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard',
    describeRoute({
      operationId: 'getBoardsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator(
      'query',
      type({
        'actions?': 'string',
        'actions_entities?': 'string',
        'actions_display?': 'string',
        'actions_format?': 'string',
        'actions_since?': 'string',
        'actions_limit?': 'string',
        'action_fields?': 'string',
        'action_member?': 'string',
        'action_member_fields?': 'string',
        'action_memberCreator?': 'string',
        'action_memberCreator_fields?': 'string',
        'cards?': 'string',
        'card_fields?': 'string',
        'card_attachments?': 'string',
        'card_attachment_fields?': 'string',
        'card_checklists?': 'string',
        'card_stickers?': 'string',
        'boardStars?': 'string',
        'labels?': 'string',
        'label_fields?': 'string',
        'labels_limit?': 'string',
        'lists?': 'string',
        'list_fields?': 'string',
        'memberships?': 'string',
        'memberships_member?': 'string',
        'memberships_member_fields?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'membersInvited?': 'string',
        'membersInvited_fields?': 'string',
        'checklists?': 'string',
        'checklist_fields?': 'string',
        'organization?': 'string',
        'organization_fields?': 'string',
        'organization_memberships?': 'string',
        'myPrefs?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard',
    describeRoute({
      operationId: 'updateBoardsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/actions',
    describeRoute({
      operationId: 'getBoardsActionsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsActionsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator(
      'query',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/boardStars',
    describeRoute({
      operationId: 'getBoardsBoardStarsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsBoardStarsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ 'filter?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/calendarKey/generate',
    describeRoute({
      operationId: 'addBoardsCalendarKeyGenerateByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addBoardsCalendarKeyGenerateByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/cards',
    describeRoute({
      operationId: 'getBoardsCardsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsCardsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator(
      'query',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/cards/:filter',
    describeRoute({
      operationId: 'getBoardsCardsByIdBoardByFilter',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getBoardsCardsByIdBoardByFilter()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', filter: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/cards/:idCard',
    describeRoute({
      operationId: 'getBoardsCardsByIdBoardByIdCard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsCardsByIdBoardByIdCard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', idCard: 'string' })),
    validator(
      'query',
      type({
        'attachments?': 'string',
        'attachment_fields?': 'string',
        'actions?': 'string',
        'actions_entities?': 'string',
        'actions_display?': 'string',
        'actions_limit?': 'string',
        'action_fields?': 'string',
        'action_memberCreator_fields?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'checkItemStates?': 'string',
        'checkItemState_fields?': 'string',
        'labels?': 'string',
        'checklists?': 'string',
        'checklist_fields?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/checklists',
    describeRoute({
      operationId: 'getBoardsChecklistsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsChecklistsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator(
      'query',
      type({
        'cards?': 'string',
        'card_fields?': 'string',
        'checkItems?': 'string',
        'checkItem_fields?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/checklists',
    describeRoute({
      operationId: 'addBoardsChecklistsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addBoardsChecklistsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsChecklistsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/closed',
    describeRoute({
      operationId: 'updateBoardsClosedByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsClosedByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsClosedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/deltas',
    describeRoute({
      operationId: 'getBoardsDeltasByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsDeltasByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator(
      'query',
      type({ tags: 'string', ixLastUpdate: 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/desc',
    describeRoute({
      operationId: 'updateBoardsDescByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsDescByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsDescSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/emailKey/generate',
    describeRoute({
      operationId: 'addBoardsEmailKeyGenerateByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addBoardsEmailKeyGenerateByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/idOrganization',
    describeRoute({
      operationId: 'updateBoardsIdOrganizationByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsIdOrganizationByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsIdOrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/blue',
    describeRoute({
      operationId: 'updateBoardsLabelNamesBlueByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsLabelNamesBlueByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', LabelNamesBlueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/green',
    describeRoute({
      operationId: 'updateBoardsLabelNamesGreenByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsLabelNamesGreenByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', LabelNamesGreenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/orange',
    describeRoute({
      operationId: 'updateBoardsLabelNamesOrangeByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsLabelNamesOrangeByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', LabelNamesOrangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/purple',
    describeRoute({
      operationId: 'updateBoardsLabelNamesPurpleByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsLabelNamesPurpleByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', LabelNamesPurpleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/red',
    describeRoute({
      operationId: 'updateBoardsLabelNamesRedByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsLabelNamesRedByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', LabelNamesRedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/yellow',
    describeRoute({
      operationId: 'updateBoardsLabelNamesYellowByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsLabelNamesYellowByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', LabelNamesYellowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/labels',
    describeRoute({
      operationId: 'getBoardsLabelsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsLabelsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator(
      'query',
      type({ 'fields?': 'string', 'limit?': 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/labels',
    describeRoute({
      operationId: 'addBoardsLabelsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addBoardsLabelsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/labels/:idLabel',
    describeRoute({
      operationId: 'getBoardsLabelsByIdBoardByIdLabel',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsLabelsByIdBoardByIdLabel()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', idLabel: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/lists',
    describeRoute({
      operationId: 'getBoardsListsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsListsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator(
      'query',
      type({
        'cards?': 'string',
        'card_fields?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/lists',
    describeRoute({
      operationId: 'addBoardsListsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addBoardsListsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsListsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/lists/:filter',
    describeRoute({
      operationId: 'getBoardsListsByIdBoardByFilter',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getBoardsListsByIdBoardByFilter()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', filter: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/markAsViewed',
    describeRoute({
      operationId: 'addBoardsMarkAsViewedByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addBoardsMarkAsViewedByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/members',
    describeRoute({
      operationId: 'getBoardsMembersByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsMembersByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator(
      'query',
      type({
        'filter?': 'string',
        'fields?': 'string',
        'activity?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/members',
    describeRoute({
      operationId: 'updateBoardsMembersByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsMembersByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/members/:filter',
    describeRoute({
      operationId: 'getBoardsMembersByIdBoardByFilter',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getBoardsMembersByIdBoardByFilter()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', filter: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/members/:idMember',
    describeRoute({
      operationId: 'updateBoardsMembersByIdBoardByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsMembersByIdBoardByIdMember()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:idBoard/members/:idMember',
    describeRoute({
      operationId: 'deleteBoardsMembersByIdBoardByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteBoardsMembersByIdBoardByIdMember()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/members/:idMember/cards',
    describeRoute({
      operationId: 'getBoardsMembersCardsByIdBoardByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsMembersCardsByIdBoardByIdMember()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', idMember: 'string' })),
    validator(
      'query',
      type({
        'actions?': 'string',
        'attachments?': 'string',
        'attachment_fields?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'checkItemStates?': 'string',
        'checklists?': 'string',
        'board?': 'string',
        'board_fields?': 'string',
        'list?': 'string',
        'list_fields?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/membersInvited',
    describeRoute({
      operationId: 'getBoardsMembersInvitedByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsMembersInvitedByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/membersInvited/:field',
    describeRoute({
      operationId: 'getBoardsMembersInvitedByIdBoardByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsMembersInvitedByIdBoardByField()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/memberships',
    describeRoute({
      operationId: 'getBoardsMembershipsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsMembershipsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator(
      'query',
      type({
        'filter?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/memberships/:idMembership',
    describeRoute({
      operationId: 'getBoardsMembershipsByIdBoardByIdMembership',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsMembershipsByIdBoardByIdMembership()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', idMembership: 'string' })),
    validator(
      'query',
      type({ 'member?': 'string', 'member_fields?': 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/memberships/:idMembership',
    describeRoute({
      operationId: 'updateBoardsMembershipsByIdBoardByIdMembership',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsMembershipsByIdBoardByIdMembership()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', idMembership: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsMembershipsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/myPrefs',
    describeRoute({
      operationId: 'getBoardsMyPrefsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsMyPrefsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/emailPosition',
    describeRoute({
      operationId: 'updateBoardsMyPrefsEmailPositionByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsMyPrefsEmailPositionByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', MyPrefsEmailPositionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/idEmailList',
    describeRoute({
      operationId: 'updateBoardsMyPrefsIdEmailListByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsMyPrefsIdEmailListByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', MyPrefsIdEmailListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showListGuide',
    describeRoute({
      operationId: 'updateBoardsMyPrefsShowListGuideByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsMyPrefsShowListGuideByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', MyPrefsShowListGuideSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebar',
    describeRoute({
      operationId: 'updateBoardsMyPrefsShowSidebarByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsMyPrefsShowSidebarByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', MyPrefsShowSidebarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarActivity',
    describeRoute({
      operationId: 'updateBoardsMyPrefsShowSidebarActivityByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsMyPrefsShowSidebarActivityByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', MyPrefsShowSidebarActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarBoardActions',
    describeRoute({
      operationId: 'updateBoardsMyPrefsShowSidebarBoardActionsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsMyPrefsShowSidebarBoardActionsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', MyPrefsShowSidebarBoardActionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarMembers',
    describeRoute({
      operationId: 'updateBoardsMyPrefsShowSidebarMembersByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsMyPrefsShowSidebarMembersByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', MyPrefsShowSidebarMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/name',
    describeRoute({
      operationId: 'updateBoardsNameByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsNameByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/organization',
    describeRoute({
      operationId: 'getBoardsOrganizationByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsOrganizationByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/organization/:field',
    describeRoute({
      operationId: 'getBoardsOrganizationByIdBoardByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getBoardsOrganizationByIdBoardByField()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/powerUps',
    describeRoute({
      operationId: 'addBoardsPowerUpsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addBoardsPowerUpsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsPowerUpsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:idBoard/powerUps/:powerUp',
    describeRoute({
      operationId: 'deleteBoardsPowerUpsByIdBoardByPowerUp',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteBoardsPowerUpsByIdBoardByPowerUp()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', powerUp: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/background',
    describeRoute({
      operationId: 'updateBoardsPrefsBackgroundByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsPrefsBackgroundByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsBackgroundSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/calendarFeedEnabled',
    describeRoute({
      operationId: 'updateBoardsPrefsCalendarFeedEnabledByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsPrefsCalendarFeedEnabledByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsCalendarFeedEnabledSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/cardAging',
    describeRoute({
      operationId: 'updateBoardsPrefsCardAgingByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsPrefsCardAgingByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsCardAgingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/cardCovers',
    describeRoute({
      operationId: 'updateBoardsPrefsCardCoversByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsPrefsCardCoversByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsCardCoversSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/comments',
    describeRoute({
      operationId: 'updateBoardsPrefsCommentsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsPrefsCommentsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/invitations',
    describeRoute({
      operationId: 'updateBoardsPrefsInvitationsByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsPrefsInvitationsByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsInvitationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/permissionLevel',
    describeRoute({
      operationId: 'updateBoardsPrefsPermissionLevelByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsPrefsPermissionLevelByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsPermissionLevelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/selfJoin',
    describeRoute({
      operationId: 'updateBoardsPrefsSelfJoinByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsPrefsSelfJoinByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsSelfJoinSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/voting',
    describeRoute({
      operationId: 'updateBoardsPrefsVotingByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsPrefsVotingByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', PrefsVotingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/subscribed',
    describeRoute({
      operationId: 'updateBoardsSubscribedByIdBoard',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateBoardsSubscribedByIdBoard()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', BoardsSubscribedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/:field',
    describeRoute({
      operationId: 'getBoardsByIdBoardByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getBoardsByIdBoardByField()',
      tags: ['board'],
    }),
    validator('param', type({ idBoard: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
