import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersUserIdHandler,
  putUsersUserIdHandler,
  deleteUsersUserIdHandler,
  getUsersUserIdConversationsHandler,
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
  .get(
    '/users/:user_id',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id',
    putUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id',
    deleteUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/conversations',
    getUsersUserIdConversationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
