import { Hono } from 'hono'
import {
  getTimesheetsHandler,
  postTimesheetsHandler,
  getTimesheetsTimesheetIDHandler,
  postTimesheetsTimesheetIDHandler,
} from '../routes'

export const timesheetsHandler = new Hono()
  .get(
    '/Timesheets',
    getTimesheetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Timesheets',
    postTimesheetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Timesheets/:TimesheetID',
    getTimesheetsTimesheetIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Timesheets/:TimesheetID',
    postTimesheetsTimesheetIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
