import { Hono } from 'hono'
import {
  getUsersIndexHandler,
  postUsersIndexHandler,
  getUsersIdIndexHandler,
  putUsersIdIndexHandler,
  deleteUsersIdIndexHandler,
  patchUsersIdIndexHandler,
  postUsersIdActivateIndexHandler,
  getUsersIdOnDutyIndexHandler,
  putUsersIdOnDutyIndexHandler,
  deleteUsersIdOnDutyIndexHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/',
    getUsersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/',
    postUsersIndexHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/',
    getUsersIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id/',
    putUsersIdIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id/',
    deleteUsersIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:id/',
    patchUsersIdIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:id/activate/',
    postUsersIdActivateIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/on_duty/',
    getUsersIdOnDutyIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:id/on_duty/',
    putUsersIdOnDutyIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:id/on_duty/',
    deleteUsersIdOnDutyIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
