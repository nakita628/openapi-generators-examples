import { Hono } from 'hono'
import { getQueryJsonHandler } from '../routes'

export const queryJsonHandler = new Hono().get(
  '/query.json',
  getQueryJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
