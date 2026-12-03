import { Hono } from 'hono'
import { getTagsResourceArnIndexHandler, postTagsResourceArnHandler } from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags/:resourceArn/',
    getTagsResourceArnIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/:resourceArn',
    postTagsResourceArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
