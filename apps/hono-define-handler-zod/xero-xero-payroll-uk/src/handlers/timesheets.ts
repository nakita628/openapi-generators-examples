import { Hono } from 'hono'
import {
  getTimesheetsHandler,
  postTimesheetsHandler,
  getTimesheetsTimesheetIDHandler,
  deleteTimesheetsTimesheetIDHandler,
  postTimesheetsTimesheetIDLinesHandler,
  postTimesheetsTimesheetIDApproveHandler,
  postTimesheetsTimesheetIDRevertToDraftHandler,
  putTimesheetsTimesheetIDLinesTimesheetLineIDHandler,
  deleteTimesheetsTimesheetIDLinesTimesheetLineIDHandler,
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
  .delete(
    '/Timesheets/:TimesheetID',
    deleteTimesheetsTimesheetIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Timesheets/:TimesheetID/Lines',
    postTimesheetsTimesheetIDLinesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Timesheets/:TimesheetID/Approve',
    postTimesheetsTimesheetIDApproveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Timesheets/:TimesheetID/RevertToDraft',
    postTimesheetsTimesheetIDRevertToDraftHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Timesheets/:TimesheetID/Lines/:TimesheetLineID',
    putTimesheetsTimesheetIDLinesTimesheetLineIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Timesheets/:TimesheetID/Lines/:TimesheetLineID',
    deleteTimesheetsTimesheetIDLinesTimesheetLineIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
