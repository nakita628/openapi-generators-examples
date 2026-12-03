import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  optionsUsersHandler,
  getUsersUserIdHandler,
  deleteUsersUserIdHandler,
  optionsUsersUserIdHandler,
  patchUsersUserIdHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/users',
    optionsUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId',
    deleteUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/users/:userId',
    optionsUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:userId',
    patchUsersUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
