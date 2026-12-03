import { Hono } from 'hono'
import {
  postAuthLoginHandler,
  postAuthLoginTotpSetupHandler,
  postAuthLoginTotpEnableHandler,
  postAuthLogoutHandler,
  getAuthIsSmtpConfiguredHandler,
  getAuthIsPasswordLoginDisabledHandler,
  postAuthRequestPasswordResetHandler,
  getAuthLoginLinkTokenHandler,
  postAuthResetPasswordHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/login',
    postAuthLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/login/totp/setup',
    postAuthLoginTotpSetupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/login/totp/enable',
    postAuthLoginTotpEnableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/logout',
    postAuthLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/is_smtp_configured',
    getAuthIsSmtpConfiguredHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/is_password_login_disabled',
    getAuthIsPasswordLoginDisabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/request_password_reset',
    postAuthRequestPasswordResetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/login_link/:token',
    getAuthLoginLinkTokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/reset_password',
    postAuthResetPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
