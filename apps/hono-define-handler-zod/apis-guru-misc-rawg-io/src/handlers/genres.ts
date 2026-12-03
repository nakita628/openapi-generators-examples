import { Hono } from 'hono'
import { getGenresHandler, getGenresIdHandler } from '../routes'

export const genresHandler = new Hono()
  .get(
    '/genres',
    getGenresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/genres/:id',
    getGenresIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
