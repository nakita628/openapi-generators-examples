import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  deleteUsersUsernameHandler,
  putUsersUsernamePasswordHandler,
  putUsersUsernameRoleHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:username',
    deleteUsersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:username/password',
    putUsersUsernamePasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:username/role',
    putUsersUsernameRoleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
