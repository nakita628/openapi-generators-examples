import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator(
      'query',
      v.object({
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_display: v.optional(v.string()),
        actions_format: v.optional(v.string(), 'list'),
        actions_since: v.optional(v.string()),
        actions_limit: v.optional(v.string(), '50'),
        action_fields: v.optional(v.string(), 'all'),
        action_member: v.optional(v.string()),
        action_member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        action_memberCreator: v.optional(v.string()),
        action_memberCreator_fields: v.optional(
          v.string(),
          'avatarHash, fullName, initials and username',
        ),
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        card_attachments: v.optional(v.string()),
        card_attachment_fields: v.optional(v.string(), 'all'),
        card_checklists: v.optional(v.string(), 'none'),
        card_stickers: v.optional(v.string()),
        boardStars: v.optional(v.string(), 'none'),
        labels: v.optional(v.string(), 'none'),
        label_fields: v.optional(v.string(), 'all'),
        labels_limit: v.optional(v.string(), '50'),
        lists: v.optional(v.string(), 'none'),
        list_fields: v.optional(v.string(), 'all'),
        memberships: v.optional(v.string(), 'none'),
        memberships_member: v.optional(v.string()),
        memberships_member_fields: v.optional(v.string(), 'fullName and username'),
        members: v.optional(v.string(), 'none'),
        member_fields: v.optional(
          v.string(),
          'avatarHash, initials, fullName, username and confirmed',
        ),
        membersInvited: v.optional(v.string(), 'none'),
        membersInvited_fields: v.optional(
          v.string(),
          'avatarHash, initials, fullName and username',
        ),
        checklists: v.optional(v.string(), 'none'),
        checklist_fields: v.optional(v.string(), 'all'),
        organization: v.optional(v.string()),
        organization_fields: v.optional(v.string(), 'name and displayName'),
        organization_memberships: v.optional(v.string(), 'none'),
        myPrefs: v.optional(v.string()),
        fields: v.optional(
          v.string(),
          'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
        ),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator(
      'query',
      v.object({
        entities: v.optional(v.string()),
        display: v.optional(v.string()),
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        limit: v.optional(v.string(), '50'),
        format: v.optional(v.string(), 'list'),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        page: v.optional(v.string(), '0'),
        idModels: v.optional(v.string()),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator(
      'query',
      v.object({ filter: v.optional(v.string(), 'mine'), key: v.string(), token: v.string() }),
    ),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator(
      'query',
      v.object({
        actions: v.optional(v.string()),
        attachments: v.optional(v.string()),
        attachment_fields: v.optional(v.string(), 'all'),
        stickers: v.optional(v.string()),
        members: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        checkItemStates: v.optional(v.string()),
        checklists: v.optional(v.string(), 'none'),
        limit: v.optional(v.string()),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        filter: v.optional(v.string(), 'visible'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idBoard: v.string(), filter: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string(), idCard: v.string() })),
    validator(
      'query',
      v.object({
        attachments: v.optional(v.string()),
        attachment_fields: v.optional(v.string(), 'all'),
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_display: v.optional(v.string()),
        actions_limit: v.optional(v.string(), '50'),
        action_fields: v.optional(v.string(), 'all'),
        action_memberCreator_fields: v.optional(
          v.string(),
          'avatarHash, fullName, initials and username',
        ),
        members: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, initials, fullName and username'),
        checkItemStates: v.optional(v.string()),
        checkItemState_fields: v.optional(v.string(), 'all'),
        labels: v.optional(v.string()),
        checklists: v.optional(v.string(), 'none'),
        checklist_fields: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator(
      'query',
      v.object({
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        checkItems: v.optional(v.string(), 'all'),
        checkItem_fields: v.optional(v.string(), 'name, nameData, pos and state'),
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator(
      'query',
      v.object({ tags: v.string(), ixLastUpdate: v.string(), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'all'),
        limit: v.optional(v.string(), '50'),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string(), idLabel: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator(
      'query',
      v.object({
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        filter: v.optional(v.string(), 'open'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string(), filter: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator(
      'query',
      v.object({
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'fullName and username'),
        activity: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string(), filter: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string(), idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string(), idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string(), idMember: v.string() })),
    validator(
      'query',
      v.object({
        actions: v.optional(v.string()),
        attachments: v.optional(v.string()),
        attachment_fields: v.optional(v.string(), 'all'),
        members: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        checkItemStates: v.optional(v.string()),
        checklists: v.optional(v.string(), 'none'),
        board: v.optional(v.string()),
        board_fields: v.optional(
          v.string(),
          'name, desc, closed, idOrganization, pinned, url and prefs',
        ),
        list: v.optional(v.string()),
        list_fields: v.optional(v.string(), 'all'),
        filter: v.optional(v.string(), 'visible'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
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
    validator('param', v.object({ idBoard: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator(
      'query',
      v.object({
        filter: v.optional(v.string(), 'all'),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'fullName and username'),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idBoard: v.string(), idMembership: v.string() })),
    validator(
      'query',
      v.object({
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'fullName and username'),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idBoard: v.string(), idMembership: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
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
    validator('param', v.object({ idBoard: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string(), powerUp: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idBoard: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
