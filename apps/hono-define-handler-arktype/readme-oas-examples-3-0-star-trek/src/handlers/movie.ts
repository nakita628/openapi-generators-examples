import { Hono } from 'hono'
import { getMovieHandler, getMovieSearchHandler, postMovieSearchHandler } from '../routes'

export const movieHandler = new Hono()
  .get(
    '/movie',
    getMovieHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/movie/search',
    getMovieSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/movie/search',
    postMovieSearchHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
