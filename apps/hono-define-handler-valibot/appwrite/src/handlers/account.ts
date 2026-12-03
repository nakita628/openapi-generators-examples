import { Hono } from 'hono'
import {
  getAccountHandler,
  postAccountHandler,
  patchAccountEmailHandler,
  getAccountIdentitiesHandler,
  deleteAccountIdentitiesIdentityIdHandler,
  postAccountJwtsHandler,
  getAccountLogsHandler,
  patchAccountMfaHandler,
  putAccountMfaAuthenticatorsTypeHandler,
  postAccountMfaAuthenticatorsTypeHandler,
  deleteAccountMfaAuthenticatorsTypeHandler,
  putAccountMfaChallengeHandler,
  postAccountMfaChallengeHandler,
  getAccountMfaFactorsHandler,
  getAccountMfaRecoveryCodesHandler,
  postAccountMfaRecoveryCodesHandler,
  patchAccountMfaRecoveryCodesHandler,
  patchAccountNameHandler,
  patchAccountPasswordHandler,
  patchAccountPhoneHandler,
  getAccountPrefsHandler,
  patchAccountPrefsHandler,
  putAccountRecoveryHandler,
  postAccountRecoveryHandler,
  getAccountSessionsHandler,
  deleteAccountSessionsHandler,
  postAccountSessionsAnonymousHandler,
  postAccountSessionsEmailHandler,
  putAccountSessionsMagicUrlHandler,
  putAccountSessionsPhoneHandler,
  postAccountSessionsTokenHandler,
  getAccountSessionsSessionIdHandler,
  deleteAccountSessionsSessionIdHandler,
  patchAccountSessionsSessionIdHandler,
  patchAccountStatusHandler,
  postAccountTokensEmailHandler,
  postAccountTokensMagicUrlHandler,
  getAccountTokensOauth2ProviderHandler,
  postAccountTokensPhoneHandler,
  putAccountVerificationHandler,
  postAccountVerificationHandler,
  putAccountVerificationPhoneHandler,
  postAccountVerificationPhoneHandler,
} from '../routes'

export const accountHandler = new Hono()
  .get(
    '/account',
    getAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account',
    postAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/email',
    patchAccountEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/identities',
    getAccountIdentitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/identities/:identityId',
    deleteAccountIdentitiesIdentityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/jwts',
    postAccountJwtsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/logs',
    getAccountLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/mfa',
    patchAccountMfaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/mfa/authenticators/:type',
    putAccountMfaAuthenticatorsTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/mfa/authenticators/:type',
    postAccountMfaAuthenticatorsTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/mfa/authenticators/:type',
    deleteAccountMfaAuthenticatorsTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/mfa/challenge',
    putAccountMfaChallengeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/mfa/challenge',
    postAccountMfaChallengeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/mfa/factors',
    getAccountMfaFactorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/mfa/recovery-codes',
    getAccountMfaRecoveryCodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/mfa/recovery-codes',
    postAccountMfaRecoveryCodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/mfa/recovery-codes',
    patchAccountMfaRecoveryCodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/name',
    patchAccountNameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/password',
    patchAccountPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/phone',
    patchAccountPhoneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/prefs',
    getAccountPrefsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/prefs',
    patchAccountPrefsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/recovery',
    putAccountRecoveryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/recovery',
    postAccountRecoveryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/sessions',
    getAccountSessionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/sessions',
    deleteAccountSessionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/sessions/anonymous',
    postAccountSessionsAnonymousHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/sessions/email',
    postAccountSessionsEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/sessions/magic-url',
    putAccountSessionsMagicUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/sessions/phone',
    putAccountSessionsPhoneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/sessions/token',
    postAccountSessionsTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/sessions/:sessionId',
    getAccountSessionsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/sessions/:sessionId',
    deleteAccountSessionsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/sessions/:sessionId',
    patchAccountSessionsSessionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account/status',
    patchAccountStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/tokens/email',
    postAccountTokensEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/tokens/magic-url',
    postAccountTokensMagicUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/tokens/oauth2/:provider',
    getAccountTokensOauth2ProviderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/tokens/phone',
    postAccountTokensPhoneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/verification',
    putAccountVerificationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/verification',
    postAccountVerificationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/verification/phone',
    putAccountVerificationPhoneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/verification/phone',
    postAccountVerificationPhoneHandler(async (c) => { throw new Error('Not implemented') }),
  )
