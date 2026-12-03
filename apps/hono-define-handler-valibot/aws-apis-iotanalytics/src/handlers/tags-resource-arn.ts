import { Hono } from 'hono'
import { getTagsResourceArnHandler, postTagsResourceArnHandler } from '../routes'

export const tagsResourceArnHandler = new Hono()
  .get(
    '/tags#resourceArn',
    getTagsResourceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags#resourceArn',
    postTagsResourceArnHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
