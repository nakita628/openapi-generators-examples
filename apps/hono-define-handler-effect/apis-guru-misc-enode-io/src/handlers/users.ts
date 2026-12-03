import { Hono } from 'hono'
import {
  deleteUsersUserIdHandler,
  deleteUsersUserIdAuthorizationHandler,
  postUsersUserIdLinkHandler,
} from '../routes'

export const usersHandler = new Hono()
  .delete(
    '/users/:userId',
    deleteUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:userId/authorization',
    deleteUsersUserIdAuthorizationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:userId/link',
    postUsersUserIdLinkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
