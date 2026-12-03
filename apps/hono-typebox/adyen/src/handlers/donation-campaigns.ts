import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DonationCampaignsRequestSchema } from '../components'

export const donationCampaignsHandler = new Hono().post(
  '/donationCampaigns',
  tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
  tbValidator('json', DonationCampaignsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
