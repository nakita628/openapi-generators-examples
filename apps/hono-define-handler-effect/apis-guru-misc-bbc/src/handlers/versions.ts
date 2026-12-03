import { Hono } from 'hono'
import { getVersionsHandler } from '../routes'

export const versionsHandler = new Hono().get(
  '/versions',
  getVersionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
