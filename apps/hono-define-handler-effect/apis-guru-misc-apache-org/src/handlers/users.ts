import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersUsernameHandler,
  deleteUsersUsernameHandler,
  patchUsersUsernameHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username',
    getUsersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:username',
    deleteUsersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:username',
    patchUsersUsernameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
