import { Hono } from 'hono'
import { getTagsArnHandler } from '../routes'

export const tagsArnHandler = new Hono().get(
  '/tags#arn',
  getTagsArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
