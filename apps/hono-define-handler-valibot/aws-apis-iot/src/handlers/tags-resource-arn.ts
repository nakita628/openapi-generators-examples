import { Hono } from 'hono'
import { getTagsResourceArnHandler } from '../routes'

export const tagsResourceArnHandler = new Hono().get(
  '/tags#resourceArn',
  getTagsResourceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
