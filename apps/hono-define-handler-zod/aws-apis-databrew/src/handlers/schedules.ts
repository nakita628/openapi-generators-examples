import { Hono } from 'hono'
import {
  getSchedulesHandler,
  postSchedulesHandler,
  getSchedulesNameHandler,
  putSchedulesNameHandler,
  deleteSchedulesNameHandler,
} from '../routes'

export const schedulesHandler = new Hono()
  .get(
    '/schedules',
    getSchedulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/schedules',
    postSchedulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/schedules/:name',
    getSchedulesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/schedules/:name',
    putSchedulesNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/schedules/:name',
    deleteSchedulesNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
