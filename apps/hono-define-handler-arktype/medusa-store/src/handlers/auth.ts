import { Hono } from 'hono'
import {
  postAuthCustomerEmailpassVerificationConfirmHandler,
  getAuthCustomerProvidersHandler,
  postAuthCustomerAuthProviderHandler,
  postAuthCustomerAuthProviderCallbackHandler,
  postAuthCustomerAuthProviderRegisterHandler,
  postAuthCustomerAuthProviderResetPasswordHandler,
  postAuthCustomerAuthProviderUpdateHandler,
  postAuthMfaChallengesIdVerifyHandler,
  getAuthMfaFactorsHandler,
  postAuthMfaFactorsHandler,
  deleteAuthMfaFactorsIdHandler,
  postAuthMfaFactorsIdVerifyHandler,
  postAuthMfaRecoveryCodesHandler,
  postAuthSessionHandler,
  deleteAuthSessionHandler,
  postAuthTokenRefreshHandler,
  postAuthVerificationConfirmHandler,
  postAuthVerificationRequestHandler,
} from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/customer/emailpass/verification/confirm',
    postAuthCustomerEmailpassVerificationConfirmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth/customer/providers',
    getAuthCustomerProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/customer/:auth_provider',
    postAuthCustomerAuthProviderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/customer/:auth_provider/callback',
    postAuthCustomerAuthProviderCallbackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/customer/:auth_provider/register',
    postAuthCustomerAuthProviderRegisterHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/customer/:auth_provider/reset-password',
    postAuthCustomerAuthProviderResetPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/customer/:auth_provider/update',
    postAuthCustomerAuthProviderUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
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
  .post(
    '/auth/verification/confirm',
    postAuthVerificationConfirmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/verification/request',
    postAuthVerificationRequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
