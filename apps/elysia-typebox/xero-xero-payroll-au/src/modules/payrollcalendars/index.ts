import { Elysia, t } from 'elysia'
import {
  APIExceptionSchema,
  CalendarTypeSchema,
  PayrollCalendarSchema,
  PayrollCalendarsSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { PayrollcalendarsModel } from './model'

export const payrollcalendars = new Elysia()
  .model({
    APIException: APIExceptionSchema,
    CalendarType: CalendarTypeSchema,
    PayrollCalendar: PayrollCalendarSchema,
    PayrollCalendars: PayrollCalendarsSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/PayrollCalendars', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PayrollcalendarsModel.getPayrollCalendarsQuery,
    headers: PayrollcalendarsModel.getPayrollCalendarsHeaders,
    response: { 200: 'PayrollCalendars', 400: 'APIException' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves payroll calendars',
      operationId: 'getPayrollCalendars',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .post('/PayrollCalendars', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PayrollcalendarsModel.createPayrollCalendarHeaders,
    body: PayrollcalendarsModel.createPayrollCalendarBody,
    response: { 200: 'PayrollCalendars', 400: t.Void() },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Creates a Payroll Calendar',
      operationId: 'createPayrollCalendar',
      security: [{ OAuth2: ['payroll.settings'] }],
    },
  })
  .get('/PayrollCalendars/:PayrollCalendarID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PayrollcalendarsModel.getPayrollCalendarParams,
    headers: PayrollcalendarsModel.getPayrollCalendarHeaders,
    response: { 200: 'PayrollCalendars', 400: 'APIException' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves payroll calendar by using a unique payroll calendar ID',
      operationId: 'getPayrollCalendar',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
