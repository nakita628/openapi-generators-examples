import { Hono } from 'hono'
import {
  postAuthLoginHandler,
  postAuthRefreshHandler,
  postAuthLogoutHandler,
  postAuthPasswordRequestHandler,
  postAuthPasswordResetHandler,
  getAuthOauthHandler,
  getAuthOauthProviderHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    postAuthLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/refresh',
    postAuthRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/logout',
    postAuthLogoutHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/password/request',
    postAuthPasswordRequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/password/reset',
    postAuthPasswordResetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/oauth',
    getAuthOauthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/oauth/:provider',
    getAuthOauthProviderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
