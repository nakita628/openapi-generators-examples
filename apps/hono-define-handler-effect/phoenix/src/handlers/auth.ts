import { Hono } from 'hono'
import {
  postAuthLoginHandler,
  getAuthLogoutHandler,
  postAuthRefreshHandler,
  postAuthPasswordResetEmailHandler,
  postAuthPasswordResetHandler,
  postAuthLdapLoginHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    postAuthLoginHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/logout',
    getAuthLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/refresh',
    postAuthRefreshHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/password-reset-email',
    postAuthPasswordResetEmailHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/password-reset',
    postAuthPasswordResetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/ldap/login',
    postAuthLdapLoginHandler(async (c) => { throw new Error('Not implemented') }),
  )
