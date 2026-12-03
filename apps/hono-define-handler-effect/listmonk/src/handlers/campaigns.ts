import { Hono } from 'hono'
import {
  getCampaignsHandler,
  postCampaignsHandler,
  getCampaignsIdHandler,
  putCampaignsIdHandler,
  deleteCampaignsIdHandler,
  getCampaignsRunningStatsHandler,
  getCampaignsAnalyticsTypeHandler,
  getCampaignsIdPreviewHandler,
  postCampaignsIdPreviewHandler,
  postCampaignsIdTextHandler,
  putCampaignsIdStatusHandler,
  putCampaignsIdArchiveHandler,
  postCampaignsIdContentHandler,
  postCampaignsIdTestHandler,
} from '../routes'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns',
    getCampaignsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaigns',
    postCampaignsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/campaigns/:id',
    getCampaignsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/campaigns/:id',
    putCampaignsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/campaigns/:id',
    deleteCampaignsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/campaigns/running/stats',
    getCampaignsRunningStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/campaigns/analytics/:type',
    getCampaignsAnalyticsTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/campaigns/:id/preview',
    getCampaignsIdPreviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaigns/:id/preview',
    postCampaignsIdPreviewHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaigns/:id/text',
    postCampaignsIdTextHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/campaigns/:id/status',
    putCampaignsIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/campaigns/:id/archive',
    putCampaignsIdArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaigns/:id/content',
    postCampaignsIdContentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/campaigns/:id/test',
    postCampaignsIdTestHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
