import { Hono } from 'hono'
import { getTagsJsonHandler } from '../routes'

export const tagsJsonHandler = new Hono().get(
  '/tags.json',
  getTagsJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
