import { Hono } from 'hono'
import { postListAlertsHandler } from '../routes'

export const listAlertsHandler = new Hono().post(
  '/ListAlerts',
  postListAlertsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
