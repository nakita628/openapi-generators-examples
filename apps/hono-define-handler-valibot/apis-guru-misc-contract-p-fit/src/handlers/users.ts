import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  getUsersMeHandler,
  postUsersMeChangePasswordHandler,
  getUsersUserIdHandler,
  deleteUsersUserIdHandler,
  patchUsersUserIdHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/me',
    getUsersMeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/me/change_password',
    postUsersMeChangePasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id',
    getUsersUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id',
    deleteUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:user_id',
    patchUsersUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
