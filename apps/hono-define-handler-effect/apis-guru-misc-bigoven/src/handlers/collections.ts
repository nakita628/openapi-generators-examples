import { Hono } from 'hono'
import { getCollectionsHandler } from '../routes'

export const collectionsHandler = new Hono().get(
  '/collections',
  getCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
