import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idList: v.string() })),
    validator(
      'query',
      v.object({
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        board: v.optional(v.string()),
        board_fields: v.optional(
          v.string(),
          'name, desc, descData, closed, idOrganization, pinned, url and prefs',
        ),
        fields: v.optional(v.string(), 'name, closed, idBoard and pos'),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idList: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idList: v.string() })),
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
  .post(
    '/lists/:idList/archiveAllCards',
    describeRoute({
      operationId: 'addListsArchiveAllCardsByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addListsArchiveAllCardsByIdList()',
      tags: ['list'],
    }),
    validator('param', v.object({ idList: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idList: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idList: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idList: v.string() })),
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
        filter: v.optional(v.string(), 'open'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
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
    validator('param', v.object({ idList: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idList: v.string(), filter: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idList: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idList: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idList: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idList: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idList: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idList: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idList: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
