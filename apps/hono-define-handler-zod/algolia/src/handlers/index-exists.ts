import { Hono } from 'hono'
import { getIndexExistsHandler } from '../routes'

export const indexExistsHandler = new Hono().get(
  '/indexExists',
  getIndexExistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
