import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ListsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idList: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cards: Type.Optional(Type.String({ default: 'none' })),
          card_fields: Type.Optional(Type.String({ default: 'all' })),
          board: Type.Optional(Type.String()),
          board_fields: Type.Optional(
            Type.String({
              default: 'name, desc, descData, closed, idOrganization, pinned, url and prefs',
            }),
          ),
          fields: Type.Optional(Type.String({ default: 'name, closed, idBoard and pos' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idList: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ListsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idList: Type.String() }))),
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
  .post(
    '/lists/:idList/archiveAllCards',
    describeRoute({
      operationId: 'addListsArchiveAllCardsByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addListsArchiveAllCardsByIdList()',
      tags: ['list'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idList: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idList: Type.String() }))),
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
      toStandardSchemaV1(Type.Object({ idList: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idList: Type.String() }))),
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
    '/lists/:idList/cards',
    describeRoute({
      operationId: 'addListsCardsByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addListsCardsByIdList()',
      tags: ['list'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ idList: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ListsCardsSchema)),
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
      toStandardSchemaV1(Type.Object({ idList: Type.String(), filter: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idList: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ListsClosedSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idList: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ListsIdBoardSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idList: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ListsMoveAllCardsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idList: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ListsNameSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idList: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ListsPosSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idList: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ListsSubscribedSchema)),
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
      toStandardSchemaV1(Type.Object({ idList: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
