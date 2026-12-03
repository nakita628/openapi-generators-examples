import { Hono } from 'hono'
import {
  getPermissionAppsAppIdHandler,
  postPermissionAppsAppIdHandler,
  deletePermissionAppsAppIdHandler,
} from '../routes'

export const permissionHandler = new Hono()
  .get(
    '/permission/apps/:appId',
    getPermissionAppsAppIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/permission/apps/:appId',
    postPermissionAppsAppIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/permission/apps/:appId',
    deletePermissionAppsAppIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
