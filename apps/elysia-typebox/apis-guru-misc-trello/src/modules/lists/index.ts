import { Elysia, t } from 'elysia'
import {
  ListsSchema,
  ListsCardsSchema,
  ListsClosedSchema,
  ListsIdBoardSchema,
  ListsMoveAllCardsSchema,
  ListsNameSchema,
  ListsPosSchema,
  ListsSubscribedSchema,
} from '../../components/schemas'
import { ListsModel } from './model'

export const lists = new Elysia()
  .model({
    Lists: ListsSchema,
    ListsCards: ListsCardsSchema,
    ListsClosed: ListsClosedSchema,
    ListsIdBoard: ListsIdBoardSchema,
    ListsMoveAllCards: ListsMoveAllCardsSchema,
    ListsName: ListsNameSchema,
    ListsPos: ListsPosSchema,
    ListsSubscribed: ListsSubscribedSchema,
  })
  .post('/lists', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ListsModel.addListsQuery,
    body: 'Lists',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'addLists()',
      operationId: 'addLists',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/lists/:idList', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListsByIdListParams,
    query: ListsModel.getListsByIdListQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'getListsByIdList()',
      operationId: 'getListsByIdList',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/lists/:idList', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.updateListsByIdListParams,
    query: ListsModel.updateListsByIdListQuery,
    body: 'Lists',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'updateListsByIdList()',
      operationId: 'updateListsByIdList',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/lists/:idList/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListsActionsByIdListParams,
    query: ListsModel.getListsActionsByIdListQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'getListsActionsByIdList()',
      operationId: 'getListsActionsByIdList',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/lists/:idList/archiveAllCards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.addListsArchiveAllCardsByIdListParams,
    query: ListsModel.addListsArchiveAllCardsByIdListQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'addListsArchiveAllCardsByIdList()',
      operationId: 'addListsArchiveAllCardsByIdList',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/lists/:idList/board', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListsBoardByIdListParams,
    query: ListsModel.getListsBoardByIdListQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'getListsBoardByIdList()',
      operationId: 'getListsBoardByIdList',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/lists/:idList/board/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListsBoardByIdListByFieldParams,
    query: ListsModel.getListsBoardByIdListByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'getListsBoardByIdListByField()',
      operationId: 'getListsBoardByIdListByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/lists/:idList/cards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListsCardsByIdListParams,
    query: ListsModel.getListsCardsByIdListQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'getListsCardsByIdList()',
      operationId: 'getListsCardsByIdList',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/lists/:idList/cards', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.addListsCardsByIdListParams,
    query: ListsModel.addListsCardsByIdListQuery,
    body: 'ListsCards',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'addListsCardsByIdList()',
      operationId: 'addListsCardsByIdList',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/lists/:idList/cards/:filter', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListsCardsByIdListByFilterParams,
    query: ListsModel.getListsCardsByIdListByFilterQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'getListsCardsByIdListByFilter()',
      operationId: 'getListsCardsByIdListByFilter',
    },
  })
  .put('/lists/:idList/closed', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.updateListsClosedByIdListParams,
    query: ListsModel.updateListsClosedByIdListQuery,
    body: 'ListsClosed',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'updateListsClosedByIdList()',
      operationId: 'updateListsClosedByIdList',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/lists/:idList/idBoard', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.updateListsIdBoardByIdListParams,
    query: ListsModel.updateListsIdBoardByIdListQuery,
    body: 'ListsIdBoard',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'updateListsIdBoardByIdList()',
      operationId: 'updateListsIdBoardByIdList',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/lists/:idList/moveAllCards', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.addListsMoveAllCardsByIdListParams,
    query: ListsModel.addListsMoveAllCardsByIdListQuery,
    body: 'ListsMoveAllCards',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'addListsMoveAllCardsByIdList()',
      operationId: 'addListsMoveAllCardsByIdList',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/lists/:idList/name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.updateListsNameByIdListParams,
    query: ListsModel.updateListsNameByIdListQuery,
    body: 'ListsName',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'updateListsNameByIdList()',
      operationId: 'updateListsNameByIdList',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/lists/:idList/pos', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.updateListsPosByIdListParams,
    query: ListsModel.updateListsPosByIdListQuery,
    body: 'ListsPos',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'updateListsPosByIdList()',
      operationId: 'updateListsPosByIdList',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/lists/:idList/subscribed', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.updateListsSubscribedByIdListParams,
    query: ListsModel.updateListsSubscribedByIdListQuery,
    body: 'ListsSubscribed',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'updateListsSubscribedByIdList()',
      operationId: 'updateListsSubscribedByIdList',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/lists/:idList/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListsByIdListByFieldParams,
    query: ListsModel.getListsByIdListByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['list'],
      summary: 'getListsByIdListByField()',
      operationId: 'getListsByIdListByField',
    },
  })
