import { Hono } from 'hono'
import {
  getCalendarsHandler,
  postCalendarsHandler,
  putCalendarsIdHandler,
  deleteCalendarsIdHandler,
} from '../routes'

export const calendarsHandler = new Hono()
  .get(
    '/calendars',
    getCalendarsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/calendars',
    postCalendarsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/calendars/:id',
    putCalendarsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/calendars/:id',
    deleteCalendarsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
