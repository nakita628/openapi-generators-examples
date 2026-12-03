import { Hono } from 'hono'
import {
  getCampaignsDataSeriesHandler,
  getCampaignsDetailsHandler,
  getCampaignsListHandler,
} from '../routes'

export const campaignsHandler = new Hono()
  .get(
    '/campaigns/data_series',
    getCampaignsDataSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/campaigns/details',
    getCampaignsDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/campaigns/list',
    getCampaignsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
