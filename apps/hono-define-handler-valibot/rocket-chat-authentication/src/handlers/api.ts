import { Hono } from 'hono'
import {
  postApiV1LoginHandler,
  postApiV1LogoutHandler,
  postApiV1LoginCodeRedeemHandler,
  getApiV1MeHandler,
  postApiV1Users2faEnableEmailHandler,
  postApiV1Users2faSendEmailCodeHandler,
  postApiV1Users2faDisableEmailHandler,
  postApiV1UsersEnableTotpHandler,
  postApiV1UsersValidateTotpHandler,
  postApiV1UsersDisableTotpHandler,
  postApiV1UsersRegenerateTotpCodesHandler,
  getApiV1UsersTotpCodesRemainingHandler,
  postApiV1TwoFactorChallengesSendEmailCodeHandler,
  postApiV1TwoFactorChallengesVerifyChallengeHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/v1/login',
    postApiV1LoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/logout',
    postApiV1LogoutHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/loginCode.redeem',
    postApiV1LoginCodeRedeemHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/me',
    getApiV1MeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.2fa.enableEmail',
    postApiV1Users2faEnableEmailHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.2fa.sendEmailCode',
    postApiV1Users2faSendEmailCodeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.2fa.disableEmail',
    postApiV1Users2faDisableEmailHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.enableTotp',
    postApiV1UsersEnableTotpHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.validateTotp',
    postApiV1UsersValidateTotpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.disableTotp',
    postApiV1UsersDisableTotpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.regenerateTotpCodes',
    postApiV1UsersRegenerateTotpCodesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.totpCodesRemaining',
    getApiV1UsersTotpCodesRemainingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/twoFactorChallenges.sendEmailCode',
    postApiV1TwoFactorChallengesSendEmailCodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/twoFactorChallenges.verifyChallenge',
    postApiV1TwoFactorChallengesVerifyChallengeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
