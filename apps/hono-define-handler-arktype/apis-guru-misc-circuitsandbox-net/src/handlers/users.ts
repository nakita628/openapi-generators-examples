import { Hono } from 'hono'
import {
  getUsersHandler,
  getUsersLabelsHandler,
  postUsersLabelsHandler,
  deleteUsersLabelsLabelIdHandler,
  getUsersListHandler,
  getUsersPresenceHandler,
  putUsersPresenceHandler,
  getUsersProfileHandler,
  putUsersProfileHandler,
  getUsersSupportinfoHandler,
  getUsersEmailAddressGetUserByEmailHandler,
  getUsersIdHandler,
  getUsersIdPresenceHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/labels',
    getUsersLabelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/labels',
    postUsersLabelsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/labels/:labelId',
    deleteUsersLabelsLabelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/list',
    getUsersListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/presence',
    getUsersPresenceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/presence',
    putUsersPresenceHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/profile',
    getUsersProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/profile',
    putUsersProfileHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/supportinfo',
    getUsersSupportinfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:emailAddress/getUserByEmail',
    getUsersEmailAddressGetUserByEmailHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id',
    getUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/presence',
    getUsersIdPresenceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
