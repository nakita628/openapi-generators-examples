import { Hono } from 'hono'
import { postQueryInsightsHandler } from '../routes'

export const queryInsightsHandler = new Hono().post(
  '/query_insights',
  postQueryInsightsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
