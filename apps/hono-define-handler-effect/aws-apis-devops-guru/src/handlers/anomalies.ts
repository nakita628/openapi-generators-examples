import { Hono } from 'hono'
import { getAnomaliesIdHandler, postAnomaliesInsightInsightIdHandler } from '../routes'

export const anomaliesHandler = new Hono()
  .get(
    '/anomalies/:Id',
    getAnomaliesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/anomalies/insight/:InsightId',
    postAnomaliesInsightInsightIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
