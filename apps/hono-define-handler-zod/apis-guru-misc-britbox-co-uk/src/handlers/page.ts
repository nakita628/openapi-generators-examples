import { Hono } from 'hono'
import { getPageHandler } from '../routes'

export const pageHandler = new Hono().get(
  '/page',
  getPageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
