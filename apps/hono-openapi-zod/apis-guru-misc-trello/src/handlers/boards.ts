import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator(
      'query',
      z.object({
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_display: z.string().exactOptional(),
        actions_format: z.string().default('list').exactOptional(),
        actions_since: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        action_member: z.string().exactOptional(),
        action_member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        action_memberCreator: z.string().exactOptional(),
        action_memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        card_attachments: z.string().exactOptional(),
        card_attachment_fields: z.string().default('all').exactOptional(),
        card_checklists: z.string().default('none').exactOptional(),
        card_stickers: z.string().exactOptional(),
        boardStars: z.string().default('none').exactOptional(),
        labels: z.string().default('none').exactOptional(),
        label_fields: z.string().default('all').exactOptional(),
        labels_limit: z.string().default('50').exactOptional(),
        lists: z.string().default('none').exactOptional(),
        list_fields: z.string().default('all').exactOptional(),
        memberships: z.string().default('none').exactOptional(),
        memberships_member: z.string().exactOptional(),
        memberships_member_fields: z.string().default('fullName and username').exactOptional(),
        members: z.string().default('none').exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, initials, fullName, username and confirmed')
          .exactOptional(),
        membersInvited: z.string().default('none').exactOptional(),
        membersInvited_fields: z
          .string()
          .default('avatarHash, initials, fullName and username')
          .exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        checklist_fields: z.string().default('all').exactOptional(),
        organization: z.string().exactOptional(),
        organization_fields: z.string().default('name and displayName').exactOptional(),
        organization_memberships: z.string().default('none').exactOptional(),
        myPrefs: z.string().exactOptional(),
        fields: z
          .string()
          .default(
            'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
          )
          .exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator(
      'query',
      z.object({
        entities: z.string().exactOptional(),
        display: z.string().exactOptional(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        limit: z.string().default('50').exactOptional(),
        format: z.string().default('list').exactOptional(),
        since: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page: z.string().default('0').exactOptional(),
        idModels: z.string().exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        memberCreator: z.string().exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator(
      'query',
      z.object({
        filter: z.string().default('mine').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator(
      'query',
      z.object({
        actions: z.string().exactOptional(),
        attachments: z.string().exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        stickers: z.string().exactOptional(),
        members: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        checkItemStates: z.string().exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        limit: z.string().exactOptional(),
        since: z.string().exactOptional(),
        before: z.string().exactOptional(),
        filter: z.string().default('visible').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idBoard: z.string(), filter: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string(), idCard: z.string() })),
    validator(
      'query',
      z.object({
        attachments: z.string().exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_display: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        action_memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        members: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, initials, fullName and username')
          .exactOptional(),
        checkItemStates: z.string().exactOptional(),
        checkItemState_fields: z.string().default('all').exactOptional(),
        labels: z.string().exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        checklist_fields: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator(
      'query',
      z.object({
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        checkItems: z.string().default('all').exactOptional(),
        checkItem_fields: z.string().default('name, nameData, pos and state').exactOptional(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator(
      'query',
      z.object({ tags: z.string(), ixLastUpdate: z.string(), key: z.string(), token: z.string() }),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        limit: z.string().default('50').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string(), idLabel: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator(
      'query',
      z.object({
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        filter: z.string().default('open').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string(), filter: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('fullName and username').exactOptional(),
        activity: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string(), filter: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string(), idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string(), idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string(), idMember: z.string() })),
    validator(
      'query',
      z.object({
        actions: z.string().exactOptional(),
        attachments: z.string().exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        members: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        checkItemStates: z.string().exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        board: z.string().exactOptional(),
        board_fields: z
          .string()
          .default('name, desc, closed, idOrganization, pinned, url and prefs')
          .exactOptional(),
        list: z.string().exactOptional(),
        list_fields: z.string().default('all').exactOptional(),
        filter: z.string().default('visible').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idBoard: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z.string().default('fullName and username').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idBoard: z.string(), idMembership: z.string() })),
    validator(
      'query',
      z.object({
        member: z.string().exactOptional(),
        member_fields: z.string().default('fullName and username').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idBoard: z.string(), idMembership: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idBoard: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string(), powerUp: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idBoard: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
