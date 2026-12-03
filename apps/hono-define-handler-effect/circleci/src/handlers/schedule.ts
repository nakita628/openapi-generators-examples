import { Hono } from 'hono'
import {
  getScheduleScheduleIdHandler,
  deleteScheduleScheduleIdHandler,
  patchScheduleScheduleIdHandler,
} from '../routes'

export const scheduleHandler = new Hono()
  .get(
    '/schedule/:schedule-id',
    getScheduleScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/schedule/:schedule-id',
    deleteScheduleScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/schedule/:schedule-id',
    patchScheduleScheduleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
