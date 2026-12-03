import { Hono } from 'hono'
import {
  getCampaignsHandler,
  postCampaignsHandler,
  getCampaignsCampaignIdHandler,
  deleteCampaignsCampaignIdHandler,
  patchCampaignsCampaignIdHandler,
  getCampaignsCampaignIdSchedulesHandler,
  postCampaignsCampaignIdSchedulesHandler,
  deleteCampaignsCampaignIdSchedulesHandler,
  patchCampaignsCampaignIdSchedulesHandler,
  postCampaignsCampaignIdSchedulesNowHandler,
  postCampaignsCampaignIdSchedulesTestHandler,
} from '../routes'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns',
    getCampaignsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaigns',
    postCampaignsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/campaigns/:campaign_id',
    getCampaignsCampaignIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/campaigns/:campaign_id',
    deleteCampaignsCampaignIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/campaigns/:campaign_id',
    patchCampaignsCampaignIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/campaigns/:campaign_id/schedules',
    getCampaignsCampaignIdSchedulesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaigns/:campaign_id/schedules',
    postCampaignsCampaignIdSchedulesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/campaigns/:campaign_id/schedules',
    deleteCampaignsCampaignIdSchedulesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/campaigns/:campaign_id/schedules',
    patchCampaignsCampaignIdSchedulesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaigns/:campaign_id/schedules/now',
    postCampaignsCampaignIdSchedulesNowHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaigns/:campaign_id/schedules/test',
    postCampaignsCampaignIdSchedulesTestHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
