import { Hono } from 'hono'
import { getCharityCampaignsHandler, getCharityDonationsHandler } from '../routes'

export const charityHandler = new Hono()
  .get(
    '/charity/campaigns',
    getCharityCampaignsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/charity/donations',
    getCharityDonationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
