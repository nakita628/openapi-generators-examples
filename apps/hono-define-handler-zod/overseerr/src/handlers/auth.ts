import { Hono } from 'hono'
import {
  getAuthMeHandler,
  postAuthPlexHandler,
  postAuthLocalHandler,
  postAuthLogoutHandler,
  postAuthResetPasswordHandler,
  postAuthResetPasswordGuidHandler,
} from '../routes'

export const authHandler = new Hono()
  .get(
    '/auth/me',
    getAuthMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/plex',
    postAuthPlexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/local',
    postAuthLocalHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/logout',
    postAuthLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/reset-password',
    postAuthResetPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/reset-password/:guid',
    postAuthResetPasswordGuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
