import { Hono } from 'hono'
import {
  getScheduleHandler,
  getScheduleIcalendarHandler,
  patchScheduleSettingsHandler,
  postScheduleSegmentHandler,
  deleteScheduleSegmentHandler,
  patchScheduleSegmentHandler,
} from '../routes'

export const scheduleHandler = new Hono()
  .get(
    '/schedule',
    getScheduleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedule/icalendar',
    getScheduleIcalendarHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/schedule/settings',
    patchScheduleSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/schedule/segment',
    postScheduleSegmentHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/schedule/segment',
    deleteScheduleSegmentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/schedule/segment',
    patchScheduleSegmentHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
