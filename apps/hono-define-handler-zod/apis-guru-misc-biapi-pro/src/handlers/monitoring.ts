import { Hono } from 'hono'
import { getMonitoringHandler } from '../routes'

export const monitoringHandler = new Hono().get(
  '/monitoring',
  getMonitoringHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
