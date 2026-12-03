import { Hono } from 'hono'
import { getGetCurationTagsHandler } from '../routes'

export const getCurationTagsHandler = new Hono().get(
  '/getCurationTags',
  getGetCurationTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
