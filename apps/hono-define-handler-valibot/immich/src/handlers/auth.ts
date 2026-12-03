import { Hono } from 'hono'
import {
  postAuthAdminSignUpHandler,
  postAuthChangePasswordHandler,
  postAuthCodeHandler,
  postAuthExchangeHandler,
  postAuthLoginHandler,
  postAuthLogoutHandler,
  putAuthPinCodeHandler,
  postAuthPinCodeHandler,
  deleteAuthPinCodeHandler,
  postAuthSessionLockHandler,
  postAuthSessionUnlockHandler,
  getAuthStatusHandler,
  postAuthValidateTokenHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/admin-sign-up',
    postAuthAdminSignUpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/change-password',
    postAuthChangePasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/code',
    postAuthCodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/exchange',
    postAuthExchangeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/login',
    postAuthLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/logout',
    postAuthLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/auth/pin-code',
    putAuthPinCodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/pin-code',
    postAuthPinCodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/pin-code',
    deleteAuthPinCodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/session/lock',
    postAuthSessionLockHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/session/unlock',
    postAuthSessionUnlockHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/status',
    getAuthStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/validateToken',
    postAuthValidateTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
