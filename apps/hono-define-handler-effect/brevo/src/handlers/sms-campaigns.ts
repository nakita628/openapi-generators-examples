import { Hono } from 'hono'
import {
  getSmsCampaignsHandler,
  postSmsCampaignsHandler,
  getSmsCampaignsCampaignIdHandler,
  putSmsCampaignsCampaignIdHandler,
  deleteSmsCampaignsCampaignIdHandler,
  postSmsCampaignsCampaignIdExportRecipientsHandler,
  postSmsCampaignsCampaignIdSendNowHandler,
  postSmsCampaignsCampaignIdSendReportHandler,
  postSmsCampaignsCampaignIdSendTestHandler,
  putSmsCampaignsCampaignIdStatusHandler,
} from '../routes'

export const smsCampaignsHandler = new Hono()
  .get(
    '/smsCampaigns',
    getSmsCampaignsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/smsCampaigns',
    postSmsCampaignsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/smsCampaigns/:campaignId',
    getSmsCampaignsCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/smsCampaigns/:campaignId',
    putSmsCampaignsCampaignIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/smsCampaigns/:campaignId',
    deleteSmsCampaignsCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/smsCampaigns/:campaignId/exportRecipients',
    postSmsCampaignsCampaignIdExportRecipientsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/smsCampaigns/:campaignId/sendNow',
    postSmsCampaignsCampaignIdSendNowHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/smsCampaigns/:campaignId/sendReport',
    postSmsCampaignsCampaignIdSendReportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/smsCampaigns/:campaignId/sendTest',
    postSmsCampaignsCampaignIdSendTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/smsCampaigns/:campaignId/status',
    putSmsCampaignsCampaignIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
