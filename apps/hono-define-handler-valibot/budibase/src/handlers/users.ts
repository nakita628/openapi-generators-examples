import { Hono } from 'hono'
import {
  postUsersHandler,
  getUsersUserIdHandler,
  putUsersUserIdHandler,
  deleteUsersUserIdHandler,
  postUsersSearchHandler,
} from '../routes'

export const usersHandler = new Hono()
  .post(
    '/users',
    postUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:userId',
    putUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId',
    deleteUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/search',
    postUsersSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
