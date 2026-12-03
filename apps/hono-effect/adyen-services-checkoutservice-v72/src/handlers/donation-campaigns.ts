import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DonationCampaignsRequestSchema } from '../components'

export const donationCampaignsHandler = new Hono().post(
  '/donationCampaigns',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(DonationCampaignsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
