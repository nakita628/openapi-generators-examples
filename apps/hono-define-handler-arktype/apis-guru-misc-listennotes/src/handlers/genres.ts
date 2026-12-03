import { Hono } from 'hono'
import { getGenresHandler } from '../routes'

export const genresHandler = new Hono().get(
  '/genres',
  getGenresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
