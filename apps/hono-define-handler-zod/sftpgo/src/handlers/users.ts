import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersUsernameHandler,
  putUsersUsernameHandler,
  deleteUsersUsernameHandler,
  putUsersUsername2faDisableHandler,
  postUsersUsernameForgotPasswordHandler,
  postUsersUsernameResetPasswordHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username',
    getUsersUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:username',
    putUsersUsernameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:username',
    deleteUsersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:username/2fa/disable',
    putUsersUsername2faDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:username/forgot-password',
    postUsersUsernameForgotPasswordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:username/reset-password',
    postUsersUsernameResetPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
