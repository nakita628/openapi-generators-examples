import { Hono } from 'hono'
import {
  getListsHandler,
  postListsHandler,
  getListsListIdHandler,
  deleteListsListIdHandler,
  patchListsListIdHandler,
  getListsListIdBookmarksHandler,
  putListsListIdBookmarksBookmarkIdHandler,
  deleteListsListIdBookmarksBookmarkIdHandler,
} from '../routes'

export const listsHandler = new Hono()
  .get(
    '/lists',
    getListsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/lists',
    postListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:listId',
    getListsListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/lists/:listId',
    deleteListsListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/lists/:listId',
    patchListsListIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/lists/:listId/bookmarks',
    getListsListIdBookmarksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/lists/:listId/bookmarks/:bookmarkId',
    putListsListIdBookmarksBookmarkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/lists/:listId/bookmarks/:bookmarkId',
    deleteListsListIdBookmarksBookmarkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
