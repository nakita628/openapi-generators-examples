import { Hono } from 'hono'
import {
  getShuttleJobSchedulesHandler,
  postShuttleJobSchedulesHandler,
  getShuttleJobSchedulesShuttleJobScheduleIdHandler,
  putShuttleJobSchedulesShuttleJobScheduleIdHandler,
  deleteShuttleJobSchedulesShuttleJobScheduleIdHandler,
} from '../routes'

export const shuttleJobSchedulesHandler = new Hono()
  .get(
    '/shuttle_job_schedules',
    getShuttleJobSchedulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shuttle_job_schedules',
    postShuttleJobSchedulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    getShuttleJobSchedulesShuttleJobScheduleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    putShuttleJobSchedulesShuttleJobScheduleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shuttle_job_schedules/:shuttle_job_schedule_id',
    deleteShuttleJobSchedulesShuttleJobScheduleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
