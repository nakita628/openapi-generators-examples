import { Hono } from 'hono'
import {
  postUsersHandler,
  postUsersLoginHandler,
  postUsersLogoutHandler,
  getUsersUserUsernameHandler,
  putUsersUserUsernameHandler,
  deleteUsersUserUsernameHandler,
} from '../routes'

export const usersHandler = new Hono()
  .post(
    '/users',
    postUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/login',
    postUsersLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/logout',
    postUsersLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:UserUsername',
    getUsersUserUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:UserUsername',
    putUsersUserUsernameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:UserUsername',
    deleteUsersUserUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
