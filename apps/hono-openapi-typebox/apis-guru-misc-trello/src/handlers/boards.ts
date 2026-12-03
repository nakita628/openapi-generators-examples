import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          actions: Type.Optional(Type.String()),
          actions_entities: Type.Optional(Type.String()),
          actions_display: Type.Optional(Type.String()),
          actions_format: Type.Optional(Type.String({ default: 'list' })),
          actions_since: Type.Optional(Type.String()),
          actions_limit: Type.Optional(Type.String({ default: '50' })),
          action_fields: Type.Optional(Type.String({ default: 'all' })),
          action_member: Type.Optional(Type.String()),
          action_member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          action_memberCreator: Type.Optional(Type.String()),
          action_memberCreator_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          cards: Type.Optional(Type.String({ default: 'none' })),
          card_fields: Type.Optional(Type.String({ default: 'all' })),
          card_attachments: Type.Optional(Type.String()),
          card_attachment_fields: Type.Optional(Type.String({ default: 'all' })),
          card_checklists: Type.Optional(Type.String({ default: 'none' })),
          card_stickers: Type.Optional(Type.String()),
          boardStars: Type.Optional(Type.String({ default: 'none' })),
          labels: Type.Optional(Type.String({ default: 'none' })),
          label_fields: Type.Optional(Type.String({ default: 'all' })),
          labels_limit: Type.Optional(Type.String({ default: '50' })),
          lists: Type.Optional(Type.String({ default: 'none' })),
          list_fields: Type.Optional(Type.String({ default: 'all' })),
          memberships: Type.Optional(Type.String({ default: 'none' })),
          memberships_member: Type.Optional(Type.String()),
          memberships_member_fields: Type.Optional(
            Type.String({ default: 'fullName and username' }),
          ),
          members: Type.Optional(Type.String({ default: 'none' })),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, initials, fullName, username and confirmed' }),
          ),
          membersInvited: Type.Optional(Type.String({ default: 'none' })),
          membersInvited_fields: Type.Optional(
            Type.String({ default: 'avatarHash, initials, fullName and username' }),
          ),
          checklists: Type.Optional(Type.String({ default: 'none' })),
          checklist_fields: Type.Optional(Type.String({ default: 'all' })),
          organization: Type.Optional(Type.String()),
          organization_fields: Type.Optional(Type.String({ default: 'name and displayName' })),
          organization_memberships: Type.Optional(Type.String({ default: 'none' })),
          myPrefs: Type.Optional(Type.String()),
          fields: Type.Optional(
            Type.String({
              default:
                'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
            }),
          ),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          entities: Type.Optional(Type.String()),
          display: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String({ default: 'all' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          limit: Type.Optional(Type.String({ default: '50' })),
          format: Type.Optional(Type.String({ default: 'list' })),
          since: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
          page: Type.Optional(Type.String({ default: '0' })),
          idModels: Type.Optional(Type.String()),
          member: Type.Optional(Type.String()),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          memberCreator: Type.Optional(Type.String()),
          memberCreator_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ default: 'mine' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          actions: Type.Optional(Type.String()),
          attachments: Type.Optional(Type.String()),
          attachment_fields: Type.Optional(Type.String({ default: 'all' })),
          stickers: Type.Optional(Type.String()),
          members: Type.Optional(Type.String()),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          checkItemStates: Type.Optional(Type.String()),
          checklists: Type.Optional(Type.String({ default: 'none' })),
          limit: Type.Optional(Type.String()),
          since: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String({ default: 'visible' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), filter: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), idCard: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          attachments: Type.Optional(Type.String()),
          attachment_fields: Type.Optional(Type.String({ default: 'all' })),
          actions: Type.Optional(Type.String()),
          actions_entities: Type.Optional(Type.String()),
          actions_display: Type.Optional(Type.String()),
          actions_limit: Type.Optional(Type.String({ default: '50' })),
          action_fields: Type.Optional(Type.String({ default: 'all' })),
          action_memberCreator_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          members: Type.Optional(Type.String()),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, initials, fullName and username' }),
          ),
          checkItemStates: Type.Optional(Type.String()),
          checkItemState_fields: Type.Optional(Type.String({ default: 'all' })),
          labels: Type.Optional(Type.String()),
          checklists: Type.Optional(Type.String({ default: 'none' })),
          checklist_fields: Type.Optional(Type.String({ default: 'all' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cards: Type.Optional(Type.String({ default: 'none' })),
          card_fields: Type.Optional(Type.String({ default: 'all' })),
          checkItems: Type.Optional(Type.String({ default: 'all' })),
          checkItem_fields: Type.Optional(
            Type.String({ default: 'name, nameData, pos and state' }),
          ),
          filter: Type.Optional(Type.String({ default: 'all' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsChecklistsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsClosedSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.String(),
          ixLastUpdate: Type.String(),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsDescSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsIdOrganizationSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(LabelNamesBlueSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(LabelNamesGreenSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(LabelNamesOrangeSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(LabelNamesPurpleSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(LabelNamesRedSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(LabelNamesYellowSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          limit: Type.Optional(Type.String({ default: '50' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsLabelsSchema)),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), idLabel: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cards: Type.Optional(Type.String({ default: 'none' })),
          card_fields: Type.Optional(Type.String({ default: 'all' })),
          filter: Type.Optional(Type.String({ default: 'open' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsListsSchema)),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), filter: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ default: 'all' })),
          fields: Type.Optional(Type.String({ default: 'fullName and username' })),
          activity: Type.Optional(Type.String()),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsMembersSchema)),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), filter: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), idMember: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsMembersSchema)),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), idMember: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), idMember: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          actions: Type.Optional(Type.String()),
          attachments: Type.Optional(Type.String()),
          attachment_fields: Type.Optional(Type.String({ default: 'all' })),
          members: Type.Optional(Type.String()),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          checkItemStates: Type.Optional(Type.String()),
          checklists: Type.Optional(Type.String({ default: 'none' })),
          board: Type.Optional(Type.String()),
          board_fields: Type.Optional(
            Type.String({ default: 'name, desc, closed, idOrganization, pinned, url and prefs' }),
          ),
          list: Type.Optional(Type.String()),
          list_fields: Type.Optional(Type.String({ default: 'all' })),
          filter: Type.Optional(Type.String({ default: 'visible' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ default: 'all' })),
          member: Type.Optional(Type.String()),
          member_fields: Type.Optional(Type.String({ default: 'fullName and username' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), idMembership: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          member: Type.Optional(Type.String()),
          member_fields: Type.Optional(Type.String({ default: 'fullName and username' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), idMembership: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsMembershipsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MyPrefsEmailPositionSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MyPrefsIdEmailListSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MyPrefsShowListGuideSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MyPrefsShowSidebarSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MyPrefsShowSidebarActivitySchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MyPrefsShowSidebarBoardActionsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MyPrefsShowSidebarMembersSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsNameSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsPowerUpsSchema)),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), powerUp: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsBackgroundSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsCalendarFeedEnabledSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsCardAgingSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsCardCoversSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsCommentsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsInvitationsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsPermissionLevelSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsSelfJoinSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsVotingSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idBoard: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(BoardsSubscribedSchema)),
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
      toStandardSchemaV1(Type.Object({ idBoard: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
