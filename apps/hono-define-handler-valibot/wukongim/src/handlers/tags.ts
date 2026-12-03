import { Hono } from 'hono'
import { getTagsHandler } from '../routes'

export const tagsHandler = new Hono().get(
  '/tags',
  getTagsHandler(async (c) => { throw new Error('Not implemented') }),
)
