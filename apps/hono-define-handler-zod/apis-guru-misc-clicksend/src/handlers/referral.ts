import { Hono } from 'hono'
import { getReferralAccountsHandler } from '../routes'

export const referralHandler = new Hono().get(
  '/referral/accounts',
  getReferralAccountsHandler(async (c) => { throw new Error('Not implemented') }),
)
