import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idList: z.string() })),
    validator(
      'query',
      z.object({
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        board: z.string().exactOptional(),
        board_fields: z
          .string()
          .default('name, desc, descData, closed, idOrganization, pinned, url and prefs')
          .exactOptional(),
        fields: z.string().default('name, closed, idBoard and pos').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idList: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idList: z.string() })),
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
  .post(
    '/lists/:idList/archiveAllCards',
    describeRoute({
      operationId: 'addListsArchiveAllCardsByIdList',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addListsArchiveAllCardsByIdList()',
      tags: ['list'],
    }),
    validator('param', z.object({ idList: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idList: z.string() })),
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
    '/lists/:idList/board/:field',
    describeRoute({
      operationId: 'getListsBoardByIdListByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getListsBoardByIdListByField()',
      tags: ['list'],
    }),
    validator('param', z.object({ idList: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idList: z.string() })),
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
        filter: z.string().default('open').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idList: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idList: z.string(), filter: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idList: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idList: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idList: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idList: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idList: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idList: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idList: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
