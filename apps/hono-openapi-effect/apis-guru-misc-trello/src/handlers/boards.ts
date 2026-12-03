import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_display: Schema.optionalKey(Schema.String),
          actions_format: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('list')),
          ),
          actions_since: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          action_member: Schema.optionalKey(Schema.String),
          action_member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          action_memberCreator: Schema.optionalKey(Schema.String),
          action_memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          card_attachments: Schema.optionalKey(Schema.String),
          card_attachment_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          card_checklists: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          card_stickers: Schema.optionalKey(Schema.String),
          boardStars: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          label_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          labels_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          lists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          list_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          memberships: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          memberships_member: Schema.optionalKey(Schema.String),
          memberships_member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
          ),
          members: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, initials, fullName, username and confirmed'),
            ),
          ),
          membersInvited: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          membersInvited_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, initials, fullName and username'),
            ),
          ),
          checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          checklist_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          organization: Schema.optionalKey(Schema.String),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name and displayName')),
          ),
          organization_memberships: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          myPrefs: Schema.optionalKey(Schema.String),
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
              ),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entities: Schema.optionalKey(Schema.String),
          display: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          idModels: Schema.optionalKey(Schema.String),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('mine'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.String),
          attachments: Schema.optionalKey(Schema.String),
          attachment_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          stickers: Schema.optionalKey(Schema.String),
          members: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          checkItemStates: Schema.optionalKey(Schema.String),
          checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          limit: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('visible'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, filter: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, idCard: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachments: Schema.optionalKey(Schema.String),
          attachment_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_display: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          action_memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          members: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, initials, fullName and username'),
            ),
          ),
          checkItemStates: Schema.optionalKey(Schema.String),
          checkItemState_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          labels: Schema.optionalKey(Schema.String),
          checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          checklist_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          checkItems: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          checkItem_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name, nameData, pos and state')),
          ),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsChecklistsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsClosedSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.String,
          ixLastUpdate: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsDescSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsIdOrganizationSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelNamesBlueSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelNamesGreenSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelNamesOrangeSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelNamesPurpleSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelNamesRedSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(LabelNamesYellowSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsLabelsSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, idLabel: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('open'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsListsSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, filter: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
          ),
          activity: Schema.optionalKey(Schema.String),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsMembersSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, filter: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, idMember: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsMembersSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, idMember: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, idMember: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.String),
          attachments: Schema.optionalKey(Schema.String),
          attachment_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          members: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          checkItemStates: Schema.optionalKey(Schema.String),
          checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          board: Schema.optionalKey(Schema.String),
          board_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('name, desc, closed, idOrganization, pinned, url and prefs'),
            ),
          ),
          list: Schema.optionalKey(Schema.String),
          list_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('visible'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, field: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idBoard: Schema.String, idMembership: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('fullName and username')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idBoard: Schema.String, idMembership: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsMembershipsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MyPrefsEmailPositionSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MyPrefsIdEmailListSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MyPrefsShowListGuideSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MyPrefsShowSidebarSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MyPrefsShowSidebarActivitySchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MyPrefsShowSidebarBoardActionsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MyPrefsShowSidebarMembersSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsNameSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, field: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsPowerUpsSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, powerUp: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsBackgroundSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsCalendarFeedEnabledSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsCardAgingSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsCardCoversSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsCommentsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsInvitationsSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsPermissionLevelSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsSelfJoinSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsVotingSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(BoardsSubscribedSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idBoard: Schema.String, field: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
