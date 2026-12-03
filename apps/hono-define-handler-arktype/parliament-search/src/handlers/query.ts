import { Hono } from 'hono'
import { getQueryHandler } from '../routes'

export const queryHandler = new Hono().get(
  '/query',
  getQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
