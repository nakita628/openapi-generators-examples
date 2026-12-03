import { Hono } from 'hono'
import {
  getTagsResourceARNHandler,
  postTagsResourceARNHandler,
  deleteTagsResourceARNTagKeysHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags/:resourceARN',
    getTagsResourceARNHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/:resourceARN',
    postTagsResourceARNHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:resourceARN#tagKeys',
    deleteTagsResourceARNTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
