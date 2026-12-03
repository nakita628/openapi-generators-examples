import { Hono } from 'hono'
import {
  getUsersHandler,
  postUsersHandler,
  patchUsersHandler,
  postUsersDeactivateHandler,
  postUsersDeleteHandler,
  postUsersReactivateHandler,
  postUsersRestoreHandler,
  deleteUsersUserIdHandler,
  postUsersUserIdDeactivateHandler,
  postUsersUserIdEventHandler,
  getUsersUserIdExportHandler,
  postUsersUserIdReactivateHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users',
    patchUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/deactivate',
    postUsersDeactivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/delete',
    postUsersDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/reactivate',
    postUsersReactivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/restore',
    postUsersRestoreHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id',
    deleteUsersUserIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/deactivate',
    postUsersUserIdDeactivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/event',
    postUsersUserIdEventHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/export',
    getUsersUserIdExportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/reactivate',
    postUsersUserIdReactivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
