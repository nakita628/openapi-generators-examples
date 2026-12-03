import { Hono } from 'hono'
import { getAdminAppsApprovedListHandler } from '../routes'

export const adminAppsApprovedListHandler = new Hono().get(
  '/admin.apps.approved.list',
  getAdminAppsApprovedListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
