import { Hono } from 'hono'
import {
  getSmsCampaignsHandler,
  postSmsCampaignsPriceHandler,
  postSmsCampaignsSendHandler,
  getSmsCampaignsCampaignIdLinkExportFilenameFilenameHandler,
  getSmsCampaignsCampaignIdLinkStatisticsHandler,
  getSmsCampaignsCampaignIdLinkTrackingHandler,
  getSmsCampaignsSmsCampaignIdHandler,
  putSmsCampaignsSmsCampaignIdHandler,
  putSmsCampaignsSmsCampaignIdCancelHandler,
} from '../routes'

export const smsCampaignsHandler = new Hono()
  .get(
    '/sms-campaigns',
    getSmsCampaignsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sms-campaigns/price',
    postSmsCampaignsPriceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sms-campaigns/send',
    postSmsCampaignsSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms-campaigns/:campaign_id/link-export?filename=:filename',
    getSmsCampaignsCampaignIdLinkExportFilenameFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms-campaigns/:campaign_id/link-statistics',
    getSmsCampaignsCampaignIdLinkStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms-campaigns/:campaign_id/link-tracking',
    getSmsCampaignsCampaignIdLinkTrackingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sms-campaigns/:sms_campaign_id',
    getSmsCampaignsSmsCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sms-campaigns/:sms_campaign_id',
    putSmsCampaignsSmsCampaignIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sms-campaigns/:sms_campaign_id/cancel',
    putSmsCampaignsSmsCampaignIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
