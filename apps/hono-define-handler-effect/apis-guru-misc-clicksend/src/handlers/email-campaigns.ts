import { Hono } from 'hono'
import {
  getEmailCampaignsHandler,
  postEmailCampaignsPriceHandler,
  postEmailCampaignsSendHandler,
  getEmailCampaignsCampaignIdHistoryHandler,
  getEmailCampaignsEmailCampaignIdHandler,
  putEmailCampaignsEmailCampaignIdHandler,
  putEmailCampaignsEmailCampaignIdCancelHandler,
} from '../routes'

export const emailCampaignsHandler = new Hono()
  .get(
    '/email-campaigns',
    getEmailCampaignsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/email-campaigns/price',
    postEmailCampaignsPriceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/email-campaigns/send',
    postEmailCampaignsSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email-campaigns/:campaign_id/history',
    getEmailCampaignsCampaignIdHistoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/email-campaigns/:email_campaign_id',
    getEmailCampaignsEmailCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/email-campaigns/:email_campaign_id',
    putEmailCampaignsEmailCampaignIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/email-campaigns/:email_campaign_id/cancel',
    putEmailCampaignsEmailCampaignIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
