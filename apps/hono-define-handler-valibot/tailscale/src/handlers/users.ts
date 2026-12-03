import { Hono } from 'hono'
import {
  getUsersUserIdHandler,
  postUsersUserIdRoleHandler,
  postUsersUserIdApproveHandler,
  postUsersUserIdSuspendHandler,
  postUsersUserIdRestoreHandler,
  postUsersUserIdDeleteHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/:userId',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/role',
    postUsersUserIdRoleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/approve',
    postUsersUserIdApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/suspend',
    postUsersUserIdSuspendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/restore',
    postUsersUserIdRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/delete',
    postUsersUserIdDeleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
