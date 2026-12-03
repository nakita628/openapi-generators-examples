import { Hono } from 'hono'
import { postMarketingEmailCampaigns202609SingleSendHandler } from '../routes'

export const marketingHandler = new Hono().post(
  '/marketing/email-campaigns/2026-09/single-send',
  postMarketingEmailCampaigns202609SingleSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
