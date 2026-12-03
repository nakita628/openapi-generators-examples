import { Elysia, t } from 'elysia'
import {
  APIExceptionSchema,
  TimesheetSchema,
  TimesheetLineSchema,
  TimesheetLinesSchema,
  TimesheetObjectSchema,
  TimesheetStatusSchema,
  TimesheetsSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { TimesheetsModel } from './model'

export const timesheets = new Elysia()
  .model({
    APIException: APIExceptionSchema,
    Timesheet: TimesheetSchema,
    TimesheetLine: TimesheetLineSchema,
    TimesheetLines: TimesheetLinesSchema,
    TimesheetObject: TimesheetObjectSchema,
    TimesheetStatus: TimesheetStatusSchema,
    Timesheets: TimesheetsSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/Timesheets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TimesheetsModel.getTimesheetsQuery,
    headers: TimesheetsModel.getTimesheetsHeaders,
    response: { 200: 'Timesheets', 400: 'APIException' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves timesheets',
      operationId: 'getTimesheets',
      security: [{ OAuth2: ['payroll.timesheets', 'payroll.timesheets.read'] }],
    },
  })
  .post('/Timesheets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TimesheetsModel.createTimesheetHeaders,
    body: TimesheetsModel.createTimesheetBody,
    response: { 200: 'Timesheets', 400: t.Void() },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Creates a timesheet',
      operationId: 'createTimesheet',
      security: [{ OAuth2: ['payroll.timesheets'] }],
    },
  })
  .get('/Timesheets/:TimesheetID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TimesheetsModel.getTimesheetParams,
    headers: TimesheetsModel.getTimesheetHeaders,
    response: { 200: 'TimesheetObject' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves a timesheet by using a unique timesheet id',
      operationId: 'getTimesheet',
      security: [{ OAuth2: ['payroll.timesheets', 'payroll.timesheets.read'] }],
    },
  })
  .post('/Timesheets/:TimesheetID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TimesheetsModel.updateTimesheetParams,
    headers: TimesheetsModel.updateTimesheetHeaders,
    body: TimesheetsModel.updateTimesheetBody,
    response: { 200: 'Timesheets' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Updates a timesheet',
      description: 'Update properties on a single timesheet',
      operationId: 'updateTimesheet',
      security: [{ OAuth2: ['payroll.timesheets'] }],
    },
  })
