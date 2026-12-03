import { Hono } from 'hono'
import { getFeedDataSeriesHandler, getFeedDetailsHandler, getFeedListHandler } from '../routes'

export const feedHandler = new Hono()
  .get(
    '/feed/data_series',
    getFeedDataSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/feed/details',
    getFeedDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/feed/list',
    getFeedListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
