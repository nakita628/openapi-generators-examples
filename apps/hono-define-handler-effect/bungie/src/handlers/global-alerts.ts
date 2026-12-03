import { Hono } from 'hono'
import { getGlobalAlertsIndexHandler } from '../routes'

export const globalAlertsHandler = new Hono().get(
  '/GlobalAlerts/',
  getGlobalAlertsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
