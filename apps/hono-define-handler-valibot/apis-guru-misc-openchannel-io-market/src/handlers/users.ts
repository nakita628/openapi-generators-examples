import { Hono } from 'hono'
import {
  getUsersHandler,
  getUsersUserIdHandler,
  postUsersUserIdHandler,
  deleteUsersUserIdHandler,
  patchUsersUserIdHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId',
    postUsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId',
    deleteUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId',
    patchUsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
