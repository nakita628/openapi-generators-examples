import { Hono } from 'hono'
import { getTrendingSearchesHandler } from '../routes'

export const trendingSearchesHandler = new Hono().get(
  '/trending_searches',
  getTrendingSearchesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
