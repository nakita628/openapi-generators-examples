import { Hono } from 'hono'
import {
  getPayrollCalendarsHandler,
  postPayrollCalendarsHandler,
  getPayrollCalendarsPayrollCalendarIDHandler,
} from '../routes'

export const payrollCalendarsHandler = new Hono()
  .get(
    '/PayrollCalendars',
    getPayrollCalendarsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/PayrollCalendars',
    postPayrollCalendarsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/PayrollCalendars/:PayrollCalendarID',
    getPayrollCalendarsPayrollCalendarIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
