import { Hono } from 'hono'
import {
  getBookmarksHandler,
  postBookmarksHandler,
  getBookmarksIdHandler,
  putBookmarksIdHandler,
  deleteBookmarksIdHandler,
  getBookmarksIdRawBodyHandler,
  postBookmarksIdTriggerHandler,
} from '../routes'

export const bookmarksHandler = new Hono()
  .get(
    '/bookmarks',
    getBookmarksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bookmarks',
    postBookmarksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bookmarks/:id',
    getBookmarksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bookmarks/:id',
    putBookmarksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bookmarks/:id',
    deleteBookmarksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bookmarks/:id/raw_body',
    getBookmarksIdRawBodyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bookmarks/:id/trigger',
    postBookmarksIdTriggerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
