import { Hono } from 'hono'
import {
  postStatsIncrementFieldHandler,
  getStatsSeriesPeriodFieldsHandler,
  getStatsTotalHandler,
} from '../routes'

export const statsHandler = new Hono()
  .post(
    '/stats/increment/:field',
    postStatsIncrementFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/series/:period/:fields',
    getStatsSeriesPeriodFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stats/total',
    getStatsTotalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
