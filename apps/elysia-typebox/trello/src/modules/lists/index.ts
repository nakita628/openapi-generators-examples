import { Elysia, t } from 'elysia'
import {
  CardSchema,
  ChecklistSchema,
  ColorSchema,
  LabelSchema,
  LimitsSchema,
  LimitsObjectSchema,
  TrelloIDSchema,
} from '../../components/schemas'
import { ListsModel } from './model'

export const lists = new Elysia()
  .model({
    Card: CardSchema,
    Checklist: ChecklistSchema,
    Color: ColorSchema,
    Label: LabelSchema,
    Limits: LimitsSchema,
    LimitsObject: LimitsObjectSchema,
    TrelloID: TrelloIDSchema,
  })
  .get('/lists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListsIdParams,
    query: ListsModel.getListsIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get a List',
      description: 'Get information about a List',
      operationId: 'get-lists-id',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .put('/lists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.putListsIdParams,
    query: ListsModel.putListsIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update a List',
      description: 'Update the properties of a List',
      operationId: 'put-lists-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .post('/lists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListsModel.postListsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create a new List',
      description: 'Create a new List on a Board',
      operationId: 'post-lists',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .post('/lists/:id/archiveAllCards', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.postListsIdArchiveallcardsParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Archive all Cards in List',
      description: 'Archive all cards in a list',
      operationId: 'post-lists-id-archiveallcards',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .post('/lists/:id/moveAllCards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.postListsIdMoveallcardsParams,
    query: ListsModel.postListsIdMoveallcardsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Move all Cards in List',
      description: 'Move all Cards in a List',
      operationId: 'post-lists-id-moveallcards',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .put('/lists/:id/closed', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.putListsIdClosedParams,
    query: ListsModel.putListsIdClosedQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Archive or unarchive a list',
      description: 'Archive or unarchive a list',
      operationId: 'put-lists-id-closed',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .put('/lists/:id/idBoard', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.putIdIdboardParams,
    query: ListsModel.putIdIdboardQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Move List to Board',
      description: 'Move a List to a different Board',
      operationId: 'put-id-idboard',
      security: [{ OAuth2: ['write:board:trello'] }],
    },
  })
  .put('/lists/:id/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.putListsIdFieldParams,
    query: ListsModel.putListsIdFieldQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Update a field on a List',
      description: 'Rename a list',
      operationId: 'put-lists-id-field',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
    },
  })
  .get('/lists/:id/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListsIdActionsParams,
    query: ListsModel.getListsIdActionsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get Actions for a List',
      description: 'Get the Actions on a List',
      operationId: 'get-lists-id-actions',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/lists/:id/board', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListsIdBoardParams,
    query: ListsModel.getListsIdBoardQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get the Board a List is on',
      description: 'Get the board a list is on',
      operationId: 'get-lists-id-board',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
  .get('/lists/:id/cards', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListsIdCardsParams,
    response: { 200: ListsModel.getListsIdCardsResponse200 },
    detail: {
      tags: [],
      summary: 'Get Cards in a List',
      description: 'List the cards in a list',
      operationId: 'get-lists-id-cards',
      security: [{ OAuth2: ['read:board:trello'] }],
    },
  })
