import { Hono } from 'hono'
import {
  getInformedDeliveryCampaignsHandler,
  postInformedDeliveryCampaignsHandler,
  getInformedDeliveryCampaignsUspsCampaignIdHandler,
  patchInformedDeliveryCampaignsUspsCampaignIdHandler,
} from '../routes'

export const informedDeliveryCampaignsHandler = new Hono()
  .get(
    '/informed_delivery_campaigns',
    getInformedDeliveryCampaignsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/informed_delivery_campaigns',
    postInformedDeliveryCampaignsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/informed_delivery_campaigns/:usps_campaign_id',
    getInformedDeliveryCampaignsUspsCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/informed_delivery_campaigns/:usps_campaign_id',
    patchInformedDeliveryCampaignsUspsCampaignIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
