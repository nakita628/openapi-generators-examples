import { Hono } from 'hono'
import { getAppsPermissionsUsersRequestHandler } from '../routes'

export const appsPermissionsUsersRequestHandler = new Hono().get(
  '/apps.permissions.users.request',
  getAppsPermissionsUsersRequestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
