import { Hono } from 'hono'
import { getInferenceCostTotalHandler, getInferenceCostTimeseriesHandler } from '../routes'

export const inferenceCostHandler = new Hono()
  .get(
    '/inferenceCost/total',
    getInferenceCostTotalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inferenceCost/timeseries',
    getInferenceCostTimeseriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
