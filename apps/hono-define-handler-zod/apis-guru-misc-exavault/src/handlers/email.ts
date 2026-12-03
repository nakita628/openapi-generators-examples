import { Hono } from 'hono'
import { postEmailReferralHandler, postEmailWelcomeUsernameHandler } from '../routes'

export const emailHandler = new Hono()
  .post(
    '/email/referral',
    postEmailReferralHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/email/welcome/:username',
    postEmailWelcomeUsernameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
