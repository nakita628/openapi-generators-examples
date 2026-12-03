import { Hono } from 'hono'
import {
  getAlertsHandler,
  postAlertsHandler,
  getAlertsAlertIdHandler,
  deleteAlertsAlertIdHandler,
  patchAlertsAlertIdHandler,
} from '../routes'

export const alertsHandler = new Hono()
  .get(
    '/alerts',
    getAlertsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/alerts',
    postAlertsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/alerts/:alert_id',
    getAlertsAlertIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/alerts/:alert_id',
    deleteAlertsAlertIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/alerts/:alert_id',
    patchAlertsAlertIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
