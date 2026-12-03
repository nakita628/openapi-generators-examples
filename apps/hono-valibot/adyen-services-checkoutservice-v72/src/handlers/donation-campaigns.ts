import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DonationCampaignsRequestSchema } from '../components'

export const donationCampaignsHandler = new Hono().post(
  '/donationCampaigns',
  sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
  sValidator('json', DonationCampaignsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
