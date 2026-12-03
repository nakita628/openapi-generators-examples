import { Hono } from 'hono'
import {
  postPermissionGroupPermissionGroupIdUsersUserIdHandler,
  deletePermissionGroupPermissionGroupIdUsersUserIdHandler,
  postPermissionGroupHandler,
  getPermissionGroupPermissionGroupIdHandler,
  putPermissionGroupPermissionGroupIdHandler,
  deletePermissionGroupPermissionGroupIdHandler,
  getPermissionGroupPermissionGroupIdUsersMaxResultsHandler,
} from '../routes'

export const permissionGroupHandler = new Hono()
  .post(
    '/permission-group/:permissionGroupId/users/:userId',
    postPermissionGroupPermissionGroupIdUsersUserIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/permission-group/:permissionGroupId/users/:userId',
    deletePermissionGroupPermissionGroupIdUsersUserIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/permission-group',
    postPermissionGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/permission-group/:permissionGroupId',
    getPermissionGroupPermissionGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/permission-group/:permissionGroupId',
    putPermissionGroupPermissionGroupIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/permission-group/:permissionGroupId',
    deletePermissionGroupPermissionGroupIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/permission-group/:permissionGroupId/users#maxResults',
    getPermissionGroupPermissionGroupIdUsersMaxResultsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
