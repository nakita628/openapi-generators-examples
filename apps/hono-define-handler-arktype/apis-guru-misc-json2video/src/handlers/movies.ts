import { Hono } from 'hono'
import { getMoviesHandler, postMoviesHandler } from '../routes'

export const moviesHandler = new Hono()
  .get(
    '/movies',
    getMoviesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/movies',
    postMoviesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
