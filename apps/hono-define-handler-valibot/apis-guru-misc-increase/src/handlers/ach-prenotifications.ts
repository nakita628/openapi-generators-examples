import { Hono } from 'hono'
import {
  getAchPrenotificationsHandler,
  postAchPrenotificationsHandler,
  getAchPrenotificationsAchPrenotificationIdHandler,
} from '../routes'

export const achPrenotificationsHandler = new Hono()
  .get(
    '/ach_prenotifications',
    getAchPrenotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ach_prenotifications',
    postAchPrenotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ach_prenotifications/:ach_prenotification_id',
    getAchPrenotificationsAchPrenotificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
