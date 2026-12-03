import { Hono } from 'hono'
import { getTagsHandler } from '../routes'

export const tagsHandler = new Hono().get(
  '/tags',
  getTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
