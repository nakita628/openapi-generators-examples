import { Hono } from 'hono'
import { postListAnomalyDetectorsHandler } from '../routes'

export const listAnomalyDetectorsHandler = new Hono().post(
  '/ListAnomalyDetectors',
  postListAnomalyDetectorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
