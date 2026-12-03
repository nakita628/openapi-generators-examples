import { Hono } from 'hono'
import { postListLogAnomaliesHandler } from '../routes'

export const listLogAnomaliesHandler = new Hono().post(
  '/list-log-anomalies',
  postListLogAnomaliesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
