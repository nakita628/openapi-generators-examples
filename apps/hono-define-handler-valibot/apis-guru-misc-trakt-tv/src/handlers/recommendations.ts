import { Hono } from 'hono'
import {
  getRecommendationsMoviesHandler,
  deleteRecommendationsMoviesIdHandler,
  getRecommendationsShowsHandler,
  deleteRecommendationsShowsIdHandler,
} from '../routes'

export const recommendationsHandler = new Hono()
  .get(
    '/recommendations/movies',
    getRecommendationsMoviesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/recommendations/movies/:id',
    deleteRecommendationsMoviesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/recommendations/shows',
    getRecommendationsShowsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/recommendations/shows/:id',
    deleteRecommendationsShowsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
