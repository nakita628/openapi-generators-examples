import { Hono } from 'hono'
import {
  getGsiBestHourHandler,
  getGsiDispatchHandler,
  getGsiMarketdataHandler,
  getGsiPredictionHandler,
} from '../routes'

export const gsiHandler = new Hono()
  .get(
    '/gsi/bestHour',
    getGsiBestHourHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gsi/dispatch',
    getGsiDispatchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gsi/marketdata',
    getGsiMarketdataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gsi/prediction',
    getGsiPredictionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
