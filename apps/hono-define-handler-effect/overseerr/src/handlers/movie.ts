import { Hono } from 'hono'
import {
  getMovieMovieIdHandler,
  getMovieMovieIdRecommendationsHandler,
  getMovieMovieIdSimilarHandler,
  getMovieMovieIdRatingsHandler,
  getMovieMovieIdRatingscombinedHandler,
} from '../routes'

export const movieHandler = new Hono()
  .get(
    '/movie/:movieId',
    getMovieMovieIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movie/:movieId/recommendations',
    getMovieMovieIdRecommendationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movie/:movieId/similar',
    getMovieMovieIdSimilarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movie/:movieId/ratings',
    getMovieMovieIdRatingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movie/:movieId/ratingscombined',
    getMovieMovieIdRatingscombinedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
