import { Hono } from 'hono'
import { getReviewsAnimeHandler, getReviewsMangaHandler } from '../routes'

export const reviewsHandler = new Hono()
  .get(
    '/reviews/anime',
    getReviewsAnimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reviews/manga',
    getReviewsMangaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
