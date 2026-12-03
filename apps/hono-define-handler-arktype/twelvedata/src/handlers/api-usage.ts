import { Hono } from 'hono'
import { getApiUsageHandler } from '../routes'

export const apiUsageHandler = new Hono().get(
  '/api_usage',
  getApiUsageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
