import { Hono } from 'hono'
import {
  getBookmarksHandler,
  postBookmarksHandler,
  getBookmarksSearchHandler,
  getBookmarksCheckUrlHandler,
  getBookmarksBookmarkIdHandler,
  deleteBookmarksBookmarkIdHandler,
  patchBookmarksBookmarkIdHandler,
  getBookmarksBookmarkIdContentHandler,
  postBookmarksBookmarkIdSummarizeHandler,
  postBookmarksBookmarkIdTagsHandler,
  deleteBookmarksBookmarkIdTagsHandler,
  getBookmarksBookmarkIdListsHandler,
  getBookmarksBookmarkIdHighlightsHandler,
  postBookmarksBookmarkIdAssetsHandler,
  putBookmarksBookmarkIdAssetsAssetIdHandler,
  deleteBookmarksBookmarkIdAssetsAssetIdHandler,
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
    '/bookmarks/search',
    getBookmarksSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bookmarks/check-url',
    getBookmarksCheckUrlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bookmarks/:bookmarkId',
    getBookmarksBookmarkIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bookmarks/:bookmarkId',
    deleteBookmarksBookmarkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/bookmarks/:bookmarkId',
    patchBookmarksBookmarkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bookmarks/:bookmarkId/content',
    getBookmarksBookmarkIdContentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bookmarks/:bookmarkId/summarize',
    postBookmarksBookmarkIdSummarizeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bookmarks/:bookmarkId/tags',
    postBookmarksBookmarkIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bookmarks/:bookmarkId/tags',
    deleteBookmarksBookmarkIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bookmarks/:bookmarkId/lists',
    getBookmarksBookmarkIdListsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bookmarks/:bookmarkId/highlights',
    getBookmarksBookmarkIdHighlightsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bookmarks/:bookmarkId/assets',
    postBookmarksBookmarkIdAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bookmarks/:bookmarkId/assets/:assetId',
    putBookmarksBookmarkIdAssetsAssetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/bookmarks/:bookmarkId/assets/:assetId',
    deleteBookmarksBookmarkIdAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
