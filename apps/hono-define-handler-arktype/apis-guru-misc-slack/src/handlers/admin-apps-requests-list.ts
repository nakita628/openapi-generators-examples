import { Hono } from 'hono'
import { getAdminAppsRequestsListHandler } from '../routes'

export const adminAppsRequestsListHandler = new Hono().get(
  '/admin.apps.requests.list',
  getAdminAppsRequestsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
