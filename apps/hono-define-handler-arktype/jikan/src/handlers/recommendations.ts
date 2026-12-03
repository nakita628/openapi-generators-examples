import { Hono } from 'hono'
import { getRecommendationsAnimeHandler, getRecommendationsMangaHandler } from '../routes'

export const recommendationsHandler = new Hono()
  .get(
    '/recommendations/anime',
    getRecommendationsAnimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recommendations/manga',
    getRecommendationsMangaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
