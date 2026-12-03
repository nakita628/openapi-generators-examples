import { Hono } from 'hono'
import { getHomeHighlightsHandler } from '../routes'

export const homeHandler = new Hono().get(
  '/home/highlights',
  getHomeHighlightsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
