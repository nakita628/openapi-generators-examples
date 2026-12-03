import { Hono } from 'hono'
import { postDonationsHandler } from '../routes'

export const donationsHandler = new Hono().post(
  '/donations',
  postDonationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
