import { Hono } from 'hono'
import { getGenresTypeHandler } from '../routes'

export const genresHandler = new Hono().get(
  '/genres/:type',
  getGenresTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
