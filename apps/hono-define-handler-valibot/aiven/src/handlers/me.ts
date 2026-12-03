import { Hono } from 'hono'
import {
  postMePasswordStrengthHandler,
  putMe2faHandler,
  putMe2faOtpHandler,
  postMeAccountInvitesAcceptHandler,
  getMeAccountInvitesHandler,
  postMeAccountInvitesRejectHandler,
  deleteMeAuthenticationMethodsUserAuthenticationMethodIdHandler,
  getMeAuthenticationMethodsHandler,
  postMeExpireTokensHandler,
  getMeHandler,
  patchMeHandler,
  postMeLogoutHandler,
  putMePasswordHandler,
  getMeReferralValidationReferralCodeHandler,
} from '../routes'

export const meHandler = new Hono()
  .post(
    '/me/password_strength',
    postMePasswordStrengthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/2fa',
    putMe2faHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/2fa/otp',
    putMe2faOtpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/account/invites/accept',
    postMeAccountInvitesAcceptHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/account/invites',
    getMeAccountInvitesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/account/invites/reject',
    postMeAccountInvitesRejectHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/authentication_methods/:user_authentication_method_id',
    deleteMeAuthenticationMethodsUserAuthenticationMethodIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/authentication_methods',
    getMeAuthenticationMethodsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/expire_tokens',
    postMeExpireTokensHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me',
    getMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/me',
    patchMeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/logout',
    postMeLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/password',
    putMePasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/referral/validation/:referral_code',
    getMeReferralValidationReferralCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
