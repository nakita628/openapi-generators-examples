import { Hono } from 'hono'
import {
  getTagsHandler,
  postTagsHandler,
  getTagsTagIdHandler,
  deleteTagsTagIdHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    getTagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags',
    postTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:tag_id',
    getTagsTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:tag_id',
    deleteTagsTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
