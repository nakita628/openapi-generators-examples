import { Hono } from 'hono'
import {
  getTagsHandler,
  postTagsHandler,
  getTagsTagIdHandler,
  deleteTagsTagIdHandler,
  patchTagsTagIdHandler,
  getTagsTagIdBookmarksHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    getTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags',
    postTagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tagId',
    getTagsTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:tagId',
    deleteTagsTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tags/:tagId',
    patchTagsTagIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tagId/bookmarks',
    getTagsTagIdBookmarksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
