import { Hono } from 'hono'
import { getFilingsIndexHandler } from '../routes'

export const filingsHandler = new Hono().get(
  '/filings/',
  getFilingsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
