import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersIdHandler,
  putUsersIdHandler,
  deleteUsersIdHandler,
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
    '/users/:id',
    getUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id',
    putUsersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id',
    deleteUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
