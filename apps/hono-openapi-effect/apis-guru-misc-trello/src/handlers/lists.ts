import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ListsSchema,
  ListsCardsSchema,
  ListsClosedSchema,
  ListsIdBoardSchema,
  ListsMoveAllCardsSchema,
  ListsNameSchema,
  ListsPosSchema,
  ListsSubscribedSchema,
} from '../components'

export const listsHandler = new Hono()
  .post(
    '/lists',
    describeRoute({
      operationId: 'addLists',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addLists()',
      tags: ['list'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ListsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList',
    describeRoute({
      operationId: 'getListsByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getListsByIdList()',
      tags: ['list'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          board: Schema.optionalKey(Schema.String),
          board_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('name, desc, descData, closed, idOrganization, pinned, url and prefs'),
            ),
          ),
          fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name, closed, idBoard and pos')),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList',
    describeRoute({
      operationId: 'updateListsByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateListsByIdList()',
      tags: ['list'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ListsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/actions',
    describeRoute({
      operationId: 'getListsActionsByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getListsActionsByIdList()',
      tags: ['list'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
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
  .post(
    '/lists/:idList/archiveAllCards',
    describeRoute({
      operationId: 'addListsArchiveAllCardsByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addListsArchiveAllCardsByIdList()',
      tags: ['list'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/board',
    describeRoute({
      operationId: 'getListsBoardByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getListsBoardByIdList()',
      tags: ['list'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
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
    '/lists/:idList/board/:field',
    describeRoute({
      operationId: 'getListsBoardByIdListByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getListsBoardByIdListByField()',
      tags: ['list'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String, field: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/cards',
    describeRoute({
      operationId: 'getListsCardsByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getListsCardsByIdList()',
      tags: ['list'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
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
    '/lists/:idList/cards',
    describeRoute({
      operationId: 'addListsCardsByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addListsCardsByIdList()',
      tags: ['list'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ListsCardsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/cards/:filter',
    describeRoute({
      operationId: 'getListsCardsByIdListByFilter',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getListsCardsByIdListByFilter()',
      tags: ['list'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String, filter: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/closed',
    describeRoute({
      operationId: 'updateListsClosedByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateListsClosedByIdList()',
      tags: ['list'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ListsClosedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/idBoard',
    describeRoute({
      operationId: 'updateListsIdBoardByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateListsIdBoardByIdList()',
      tags: ['list'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ListsIdBoardSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists/:idList/moveAllCards',
    describeRoute({
      operationId: 'addListsMoveAllCardsByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addListsMoveAllCardsByIdList()',
      tags: ['list'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ListsMoveAllCardsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/name',
    describeRoute({
      operationId: 'updateListsNameByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateListsNameByIdList()',
      tags: ['list'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ListsNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/pos',
    describeRoute({
      operationId: 'updateListsPosByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateListsPosByIdList()',
      tags: ['list'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ListsPosSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:idList/subscribed',
    describeRoute({
      operationId: 'updateListsSubscribedByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateListsSubscribedByIdList()',
      tags: ['list'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(ListsSubscribedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists/:idList/:field',
    describeRoute({
      operationId: 'getListsByIdListByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getListsByIdListByField()',
      tags: ['list'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idList: Schema.String, field: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
