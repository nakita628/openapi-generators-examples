import { Hono } from 'hono'
import {
  getUsersIndexHandler,
  postUsersIndexHandler,
  getUsersIdIndexHandler,
  putUsersIdIndexHandler,
  deleteUsersIdIndexHandler,
  patchUsersIdIndexHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/',
    getUsersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/',
    postUsersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/',
    getUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id/',
    putUsersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id/',
    deleteUsersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:id/',
    patchUsersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
