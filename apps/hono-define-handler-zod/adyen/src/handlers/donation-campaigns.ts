import { Hono } from 'hono'
import { postDonationCampaignsHandler } from '../routes'

export const donationCampaignsHandler = new Hono().post(
  '/donationCampaigns',
  postDonationCampaignsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
