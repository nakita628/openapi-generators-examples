import { Hono } from 'hono'
import {
  getEmailCampaignsHandler,
  postEmailCampaignsHandler,
  postEmailCampaignsImagesHandler,
  getEmailCampaignsCampaignIdHandler,
  putEmailCampaignsCampaignIdHandler,
  deleteEmailCampaignsCampaignIdHandler,
  getEmailCampaignsCampaignIdAbTestCampaignResultHandler,
  postEmailCampaignsCampaignIdExportRecipientsHandler,
  postEmailCampaignsCampaignIdSendNowHandler,
  postEmailCampaignsCampaignIdSendReportHandler,
  postEmailCampaignsCampaignIdSendTestHandler,
  getEmailCampaignsCampaignIdSharedUrlHandler,
  putEmailCampaignsCampaignIdStatusHandler,
} from '../routes'

export const emailCampaignsHandler = new Hono()
  .get(
    '/emailCampaigns',
    getEmailCampaignsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/emailCampaigns',
    postEmailCampaignsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/emailCampaigns/images',
    postEmailCampaignsImagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emailCampaigns/:campaignId',
    getEmailCampaignsCampaignIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/emailCampaigns/:campaignId',
    putEmailCampaignsCampaignIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/emailCampaigns/:campaignId',
    deleteEmailCampaignsCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emailCampaigns/:campaignId/abTestCampaignResult',
    getEmailCampaignsCampaignIdAbTestCampaignResultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/emailCampaigns/:campaignId/exportRecipients',
    postEmailCampaignsCampaignIdExportRecipientsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/emailCampaigns/:campaignId/sendNow',
    postEmailCampaignsCampaignIdSendNowHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/emailCampaigns/:campaignId/sendReport',
    postEmailCampaignsCampaignIdSendReportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/emailCampaigns/:campaignId/sendTest',
    postEmailCampaignsCampaignIdSendTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/emailCampaigns/:campaignId/sharedUrl',
    getEmailCampaignsCampaignIdSharedUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/emailCampaigns/:campaignId/status',
    putEmailCampaignsCampaignIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
