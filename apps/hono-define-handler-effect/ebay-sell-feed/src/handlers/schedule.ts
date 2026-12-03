import { Hono } from 'hono'
import {
  getScheduleHandler,
  postScheduleHandler,
  getScheduleScheduleIdHandler,
  putScheduleScheduleIdHandler,
  deleteScheduleScheduleIdHandler,
  getScheduleScheduleIdDownloadResultFileHandler,
} from '../routes'

export const scheduleHandler = new Hono()
  .get(
    '/schedule',
    getScheduleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/schedule',
    postScheduleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedule/:schedule_id',
    getScheduleScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/schedule/:schedule_id',
    putScheduleScheduleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/schedule/:schedule_id',
    deleteScheduleScheduleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedule/:schedule_id/download_result_file',
    getScheduleScheduleIdDownloadResultFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
