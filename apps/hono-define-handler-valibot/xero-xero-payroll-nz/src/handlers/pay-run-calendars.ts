import { Hono } from 'hono'
import {
  getPayRunCalendarsHandler,
  postPayRunCalendarsHandler,
  getPayRunCalendarsPayrollCalendarIDHandler,
} from '../routes'

export const payRunCalendarsHandler = new Hono()
  .get(
    '/PayRunCalendars',
    getPayRunCalendarsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/PayRunCalendars',
    postPayRunCalendarsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/PayRunCalendars/:PayrollCalendarID',
    getPayRunCalendarsPayrollCalendarIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
