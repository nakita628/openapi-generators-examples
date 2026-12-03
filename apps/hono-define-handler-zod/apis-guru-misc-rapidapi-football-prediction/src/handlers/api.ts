import { Hono } from 'hono'
import {
  getApiV2ListFederationsHandler,
  getApiV2ListMarketsHandler,
  getApiV2PerformanceStatsHandler,
  getApiV2PredictionsHandler,
  getApiV2PredictionsIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v2/list-federations',
    getApiV2ListFederationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/list-markets',
    getApiV2ListMarketsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/performance-stats',
    getApiV2PerformanceStatsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/predictions',
    getApiV2PredictionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/predictions/:id',
    getApiV2PredictionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
