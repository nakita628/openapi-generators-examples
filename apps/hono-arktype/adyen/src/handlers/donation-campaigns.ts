import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DonationCampaignsRequestSchema } from '../components'

export const donationCampaignsHandler = new Hono().post(
  '/donationCampaigns',
  sValidator('header', type({ 'idempotency-key?': 'string' })),
  sValidator('json', DonationCampaignsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
