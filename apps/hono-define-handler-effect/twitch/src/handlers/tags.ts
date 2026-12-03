import { Hono } from 'hono'
import { getTagsStreamsHandler } from '../routes'

export const tagsHandler = new Hono().get(
  '/tags/streams',
  getTagsStreamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
