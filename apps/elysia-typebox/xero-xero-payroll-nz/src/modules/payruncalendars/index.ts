import { Elysia } from 'elysia'
import {
  CalendarTypeSchema,
  InvalidFieldSchema,
  PaginationSchema,
  PayRunCalendarSchema,
  PayRunCalendarObjectSchema,
  PayRunCalendarsSchema,
  ProblemSchema,
} from '../../components/schemas'
import { PayruncalendarsModel } from './model'

export const payruncalendars = new Elysia()
  .model({
    CalendarType: CalendarTypeSchema,
    InvalidField: InvalidFieldSchema,
    Pagination: PaginationSchema,
    PayRunCalendar: PayRunCalendarSchema,
    PayRunCalendarObject: PayRunCalendarObjectSchema,
    PayRunCalendars: PayRunCalendarsSchema,
    Problem: ProblemSchema,
  })
  .get('/PayRunCalendars', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PayruncalendarsModel.getPayRunCalendarsQuery,
    headers: PayruncalendarsModel.getPayRunCalendarsHeaders,
    response: { 200: 'PayRunCalendars' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves payrun calendars',
      operationId: 'getPayRunCalendars',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .post('/PayRunCalendars', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PayruncalendarsModel.createPayRunCalendarHeaders,
    body: 'PayRunCalendar',
    response: { 200: 'PayRunCalendarObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Creates a new payrun calendar',
      operationId: 'createPayRunCalendar',
      security: [{ OAuth2: ['payroll.settings'] }],
    },
  })
  .get('/PayRunCalendars/:PayrollCalendarID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PayruncalendarsModel.getPayRunCalendarParams,
    headers: PayruncalendarsModel.getPayRunCalendarHeaders,
    response: { 200: 'PayRunCalendarObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific payrun calendar by using a unique payroll calendar ID',
      operationId: 'getPayRunCalendar',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
