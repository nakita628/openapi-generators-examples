import { Hono } from 'hono'
import {
  getTagsResourceArnHandler,
  postTagsResourceArnHandler,
  deleteTagsResourceArnTagKeysHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags/:resourceArn',
    getTagsResourceArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/:resourceArn',
    postTagsResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:resourceArn#tagKeys',
    deleteTagsResourceArnTagKeysHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
