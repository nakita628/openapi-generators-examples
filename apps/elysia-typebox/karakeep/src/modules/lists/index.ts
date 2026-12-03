import { Elysia, t } from 'elysia'
import {
  BookmarkSchema,
  ErrorSchema,
  ListSchema,
  PaginatedBookmarksSchema,
} from '../../components/schemas'
import { ListsModel } from './model'

export const lists = new Elysia()
  .model({
    Bookmark: BookmarkSchema,
    Error: ErrorSchema,
    List: ListSchema,
    PaginatedBookmarks: PaginatedBookmarksSchema,
  })
  .get('/lists', () => { throw new Error('Not implemented') }, {
    response: { 200: ListsModel.listListsResponse200, 401: t.Void() },
    detail: {
      tags: ['Lists'],
      summary: 'Get all lists',
      description:
        'Retrieve all bookmark lists for the authenticated user, including both manual and smart lists.',
      operationId: 'listLists',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: ListsModel.createListBody,
    response: { 201: 'List', 400: 'Error', 401: t.Void() },
    detail: {
      tags: ['Lists'],
      summary: 'Create a new list',
      description:
        'Create a new bookmark list. Lists can be manual (bookmarks are added explicitly) or smart (bookmarks are matched automatically by a search query).',
      operationId: 'createList',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/lists/:listId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListParams,
    response: { 200: 'List', 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Get a single list',
      description: 'Retrieve a single list by its ID.',
      operationId: 'getList',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/lists/:listId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.deleteListParams,
    response: { 204: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Delete a list',
      description:
        'Delete a list. This removes the list only — bookmarks within it are not deleted.',
      operationId: 'deleteList',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/lists/:listId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ListsModel.updateListParams,
    body: ListsModel.updateListBody,
    response: { 200: 'List', 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Update a list',
      description:
        'Partially update a list. Only the fields provided in the request body will be updated.',
      operationId: 'updateList',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/lists/:listId/bookmarks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ListsModel.getListBookmarksParams,
    query: ListsModel.getListBookmarksQuery,
    response: { 200: 'PaginatedBookmarks', 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Get bookmarks in a list',
      description:
        "Retrieve a paginated list of bookmarks within the specified list. For smart lists, bookmarks are computed from the list's query.",
      operationId: 'getListBookmarks',
      security: [{ bearerAuth: [] }],
    },
  })
  .put('/lists/:listId/bookmarks/:bookmarkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.addBookmarkToListParams,
    response: { 204: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Add a bookmark to a list',
      description:
        'Add a bookmark to a manual list. This operation is idempotent — adding an already-present bookmark has no effect.',
      operationId: 'addBookmarkToList',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/lists/:listId/bookmarks/:bookmarkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ListsModel.removeBookmarkFromListParams,
    response: { 204: t.Void(), 400: 'Error', 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Remove a bookmark from a list',
      description: 'Remove a bookmark from a manual list.',
      operationId: 'removeBookmarkFromList',
      security: [{ bearerAuth: [] }],
    },
  })
