import { Hono } from 'hono'
import {
  postAuthLoginHandler,
  deleteAuthLogoutTokenHandler,
  getAuthTokenBasicuserinformationHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    postAuthLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/logout/:token',
    deleteAuthLogoutTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/:token/basicuserinformation',
    getAuthTokenBasicuserinformationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
