import { Hono } from 'hono'
import {
  getTagsHandler,
  postTagsHandler,
  getTagsTagGidHandler,
  putTagsTagGidHandler,
  deleteTagsTagGidHandler,
  getTagsTagGidTasksHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    getTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags',
    postTagsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tag_gid',
    getTagsTagGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tags/:tag_gid',
    putTagsTagGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:tag_gid',
    deleteTagsTagGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tag_gid/tasks',
    getTagsTagGidTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
