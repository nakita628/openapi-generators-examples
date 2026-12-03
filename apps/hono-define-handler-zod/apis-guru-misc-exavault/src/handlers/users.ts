import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersIdHandler,
  deleteUsersIdHandler,
  patchUsersIdHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id',
    getUsersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id',
    deleteUsersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:id',
    patchUsersIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
