import { Hono } from 'hono'
import {
  postAuthAccountCreateHandler,
  postAuthAccountReverifyHandler,
  putAuthAccountDeleteHandler,
  postAuthAccountDeleteHandler,
  getAuthAccountIndexHandler,
  postAuthAccountDisableHandler,
  patchAuthAccountChangePasswordHandler,
  patchAuthAccountChangeEmailHandler,
  postAuthAccountVerifyCodeHandler,
  postAuthAccountResetPasswordHandler,
  patchAuthAccountResetPasswordHandler,
  postAuthSessionLoginHandler,
  postAuthSessionLogoutHandler,
  getAuthSessionAllHandler,
  deleteAuthSessionAllHandler,
  deleteAuthSessionIdHandler,
  patchAuthSessionIdHandler,
  putAuthMfaTicketHandler,
  getAuthMfaIndexHandler,
  postAuthMfaRecoveryHandler,
  patchAuthMfaRecoveryHandler,
  getAuthMfaMethodsHandler,
  putAuthMfaTotpHandler,
  postAuthMfaTotpHandler,
  deleteAuthMfaTotpHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/account/create',
    postAuthAccountCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/account/reverify',
    postAuthAccountReverifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/auth/account/delete',
    putAuthAccountDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/account/delete',
    postAuthAccountDeleteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/account/',
    getAuthAccountIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/account/disable',
    postAuthAccountDisableHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/auth/account/change/password',
    patchAuthAccountChangePasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/auth/account/change/email',
    patchAuthAccountChangeEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/account/verify/:code',
    postAuthAccountVerifyCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/account/reset_password',
    postAuthAccountResetPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/auth/account/reset_password',
    patchAuthAccountResetPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/session/login',
    postAuthSessionLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/session/logout',
    postAuthSessionLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/session/all',
    getAuthSessionAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/session/all',
    deleteAuthSessionAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/session/:id',
    deleteAuthSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/auth/session/:id',
    patchAuthSessionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/auth/mfa/ticket',
    putAuthMfaTicketHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/mfa/',
    getAuthMfaIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/mfa/recovery',
    postAuthMfaRecoveryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/auth/mfa/recovery',
    patchAuthMfaRecoveryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/mfa/methods',
    getAuthMfaMethodsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/auth/mfa/totp',
    putAuthMfaTotpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/mfa/totp',
    postAuthMfaTotpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/mfa/totp',
    deleteAuthMfaTotpHandler(async (c) => { throw new Error('Not implemented') }),
  )
