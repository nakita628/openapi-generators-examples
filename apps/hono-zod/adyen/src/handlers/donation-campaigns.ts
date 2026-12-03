import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DonationCampaignsRequestSchema } from '../components'

export const donationCampaignsHandler = new Hono().post(
  '/donationCampaigns',
  sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
  sValidator('json', DonationCampaignsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
