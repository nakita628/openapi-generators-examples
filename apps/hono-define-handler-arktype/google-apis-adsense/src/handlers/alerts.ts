import { Hono } from 'hono'
import { getAlertsHandler, deleteAlertsAlertIdHandler } from '../routes'

export const alertsHandler = new Hono()
  .get(
    '/alerts',
    getAlertsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/alerts/:alertId',
    deleteAlertsAlertIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
