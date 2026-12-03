import { Hono } from 'hono'
import { getAppsPermissionsUsersListHandler } from '../routes'

export const appsPermissionsUsersListHandler = new Hono().get(
  '/apps.permissions.users.list',
  getAppsPermissionsUsersListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
