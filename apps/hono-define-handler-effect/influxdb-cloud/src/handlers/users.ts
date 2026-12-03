import { Hono } from 'hono'
import {
  putUsersUserIDPasswordHandler,
  postUsersUserIDPasswordHandler,
  getUsersHandler,
  postUsersHandler,
  getUsersUserIDHandler,
  deleteUsersUserIDHandler,
  patchUsersUserIDHandler,
} from '../routes'

export const usersHandler = new Hono()
  .put(
    '/users/:userID/password',
    putUsersUserIDPasswordHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userID/password',
    postUsersUserIDPasswordHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users',
    getUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userID',
    getUsersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userID',
    deleteUsersUserIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userID',
    patchUsersUserIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
