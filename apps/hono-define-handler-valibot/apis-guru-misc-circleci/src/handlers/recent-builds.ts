import { Hono } from 'hono'
import { getRecentBuildsHandler } from '../routes'

export const recentBuildsHandler = new Hono().get(
  '/recent-builds',
  getRecentBuildsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
