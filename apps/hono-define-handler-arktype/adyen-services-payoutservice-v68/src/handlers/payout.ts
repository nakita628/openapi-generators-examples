import { Hono } from 'hono'
import { postPayoutHandler } from '../routes'

export const payoutHandler = new Hono().post(
  '/payout',
  postPayoutHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
