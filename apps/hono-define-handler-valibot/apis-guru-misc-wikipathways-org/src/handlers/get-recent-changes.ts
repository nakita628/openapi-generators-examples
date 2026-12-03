import { Hono } from 'hono'
import { getGetRecentChangesHandler } from '../routes'

export const getRecentChangesHandler = new Hono().get(
  '/getRecentChanges',
  getGetRecentChangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
