import { Hono } from 'hono'
import { getAlertsHandler } from '../routes'

export const alertsHandler = new Hono().get(
  '/alerts',
  getAlertsHandler(async (c) => { throw new Error('Not implemented') }),
)
