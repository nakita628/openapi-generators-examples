import { Hono } from 'hono'
import {
  getAlertsAlertIdHandler,
  postAlertsAlertIdHandler,
  postAlertsAlertIdDeleteHandler,
  getAlertsHandler,
  postAlertsHandler,
  getAlertsAlertIdAlertStatusesHandler,
} from '../routes'

export const alertsHandler = new Hono()
  .get(
    '/alerts/:alert-id',
    getAlertsAlertIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/:alert-id',
    postAlertsAlertIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts/:alert-id/delete',
    postAlertsAlertIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts',
    getAlertsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts',
    postAlertsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/:alert-id/alert_statuses',
    getAlertsAlertIdAlertStatusesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
