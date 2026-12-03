import { Hono } from 'hono'
import { getAppsHandler } from '../routes'

export const appsHandler = new Hono().get(
  '/apps',
  getAppsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
