import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersIdHandler,
  getUsersIdCustomdataHandler,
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
    '/users/:id',
    getUsersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/customdata',
    getUsersIdCustomdataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
