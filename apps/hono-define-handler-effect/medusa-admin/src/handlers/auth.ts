import { Hono } from 'hono'
import {
  postAuthMfaChallengesIdVerifyHandler,
  getAuthMfaFactorsHandler,
  postAuthMfaFactorsHandler,
  deleteAuthMfaFactorsIdHandler,
  postAuthMfaFactorsIdVerifyHandler,
  postAuthMfaRecoveryCodesHandler,
  postAuthSessionHandler,
  deleteAuthSessionHandler,
  postAuthTokenRefreshHandler,
  getAuthUserProvidersHandler,
  postAuthUserAuthProviderHandler,
  postAuthUserAuthProviderCallbackHandler,
  postAuthUserAuthProviderRegisterHandler,
  postAuthUserAuthProviderResetPasswordHandler,
  postAuthUserAuthProviderUpdateHandler,
  postAuthAuthProviderUserHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/mfa/challenges/:id/verify',
    postAuthMfaChallengesIdVerifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/mfa/factors',
    getAuthMfaFactorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/mfa/factors',
    postAuthMfaFactorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/mfa/factors/:id',
    deleteAuthMfaFactorsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/mfa/factors/:id/verify',
    postAuthMfaFactorsIdVerifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/mfa/recovery-codes',
    postAuthMfaRecoveryCodesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/session',
    postAuthSessionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/session',
    deleteAuthSessionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/token/refresh',
    postAuthTokenRefreshHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/user/providers',
    getAuthUserProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/user/:auth_provider',
    postAuthUserAuthProviderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/user/:auth_provider/callback',
    postAuthUserAuthProviderCallbackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/user/:auth_provider/register',
    postAuthUserAuthProviderRegisterHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/user/:auth_provider/reset-password',
    postAuthUserAuthProviderResetPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/user/:auth_provider/update',
    postAuthUserAuthProviderUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/:auth_provider/user',
    postAuthAuthProviderUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
