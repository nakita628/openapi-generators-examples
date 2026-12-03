import { Hono } from 'hono'
import { getGenresMovieHandler, getGenresTvHandler } from '../routes'

export const genresHandler = new Hono()
  .get(
    '/genres/movie',
    getGenresMovieHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genres/tv',
    getGenresTvHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
