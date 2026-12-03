import { Hono } from 'hono'
import {
  postUsermanagementHandler,
  getUsermanagementRolesHandler,
  postUsermanagementUpdateUsernameHandler,
  getUsermanagementUsersHandler,
  getUsermanagementUsersReloadHandler,
  deleteUsermanagementUsernameHandler,
} from '../routes'

export const usermanagementHandler = new Hono()
  .post(
    '/usermanagement',
    postUsermanagementHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/usermanagement/roles',
    getUsermanagementRolesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/usermanagement/update/:username',
    postUsermanagementUpdateUsernameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/usermanagement/users',
    getUsermanagementUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/usermanagement/users/reload',
    getUsermanagementUsersReloadHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/usermanagement/:username',
    deleteUsermanagementUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
