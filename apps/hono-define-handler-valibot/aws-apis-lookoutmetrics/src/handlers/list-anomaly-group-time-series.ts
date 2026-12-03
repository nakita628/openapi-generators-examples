import { Hono } from 'hono'
import { postListAnomalyGroupTimeSeriesHandler } from '../routes'

export const listAnomalyGroupTimeSeriesHandler = new Hono().post(
  '/ListAnomalyGroupTimeSeries',
  postListAnomalyGroupTimeSeriesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
