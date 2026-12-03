import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', ListsSchema),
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
    validator('param', type({ idList: 'string' })),
    validator(
      'query',
      type({
        'cards?': 'string',
        'card_fields?': 'string',
        'board?': 'string',
        'board_fields?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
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
    validator('param', type({ idList: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', ListsSchema),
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
    validator('param', type({ idList: 'string' })),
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
  .post(
    '/lists/:idList/archiveAllCards',
    describeRoute({
      operationId: 'addListsArchiveAllCardsByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addListsArchiveAllCardsByIdList()',
      tags: ['list'],
    }),
    validator('param', type({ idList: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idList: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idList: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idList: 'string' })),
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
  .post(
    '/lists/:idList/cards',
    describeRoute({
      operationId: 'addListsCardsByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addListsCardsByIdList()',
      tags: ['list'],
    }),
    validator('param', type({ idList: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', ListsCardsSchema),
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
    validator('param', type({ idList: 'string', filter: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idList: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', ListsClosedSchema),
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
    validator('param', type({ idList: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', ListsIdBoardSchema),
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
    validator('param', type({ idList: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', ListsMoveAllCardsSchema),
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
    validator('param', type({ idList: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', ListsNameSchema),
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
    validator('param', type({ idList: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', ListsPosSchema),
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
    validator('param', type({ idList: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    validator('json', ListsSubscribedSchema),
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
    validator('param', type({ idList: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
