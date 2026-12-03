import { Elysia } from 'elysia'
import {
  InvalidFieldSchema,
  PaginationSchema,
  ProblemSchema,
  TimesheetSchema,
  TimesheetLineSchema,
  TimesheetLineObjectSchema,
  TimesheetLinesSchema,
  TimesheetObjectSchema,
  TimesheetsSchema,
} from '../../components/schemas'
import { TimesheetsModel } from './model'

export const timesheets = new Elysia()
  .model({
    InvalidField: InvalidFieldSchema,
    Pagination: PaginationSchema,
    Problem: ProblemSchema,
    Timesheet: TimesheetSchema,
    TimesheetLine: TimesheetLineSchema,
    TimesheetLineObject: TimesheetLineObjectSchema,
    TimesheetLines: TimesheetLinesSchema,
    TimesheetObject: TimesheetObjectSchema,
    Timesheets: TimesheetsSchema,
  })
  .get('/Timesheets', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TimesheetsModel.getTimesheetsQuery,
    headers: TimesheetsModel.getTimesheetsHeaders,
    response: { 200: 'Timesheets' },
    detail: {
      tags: ['PayrollAuV2'],
      summary: 'Retrieves timesheets',
      operationId: 'getTimesheets',
      security: [{ OAuth2: ['payroll.timesheets', 'payroll.timesheets.read'] }],
    },
  })
  .post('/Timesheets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TimesheetsModel.createTimesheetHeaders,
    body: 'Timesheet',
    response: { 200: 'TimesheetObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollAuV2'],
      summary: 'Creates a new timesheet',
      operationId: 'createTimesheet',
      security: [{ OAuth2: ['payroll.timesheets'] }],
    },
  })
  .get('/Timesheets/:TimesheetID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TimesheetsModel.getTimesheetParams,
    headers: TimesheetsModel.getTimesheetHeaders,
    response: { 200: 'TimesheetObject' },
    detail: {
      tags: ['PayrollAuV2'],
      summary: 'Retrieve a specific timesheet by using a unique timesheet ID',
      operationId: 'getTimesheet',
      security: [{ OAuth2: ['payroll.timesheets', 'payroll.timesheets.read'] }],
    },
  })
  .delete('/Timesheets/:TimesheetID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TimesheetsModel.deleteTimesheetParams,
    headers: TimesheetsModel.deleteTimesheetHeaders,
    response: { 200: 'TimesheetLine', 400: 'Problem' },
    detail: {
      tags: ['PayrollAuV2'],
      summary: 'Deletes a specific timesheet',
      operationId: 'deleteTimesheet',
      security: [{ OAuth2: ['payroll.timesheets'] }],
    },
  })
  .post('/Timesheets/:TimesheetID/Lines', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TimesheetsModel.createTimesheetLineParams,
    headers: TimesheetsModel.createTimesheetLineHeaders,
    body: 'TimesheetLine',
    response: { 200: 'TimesheetLineObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollAuV2'],
      summary: 'Creates a new timesheet line for a specific timesheet using a unique timesheet ID',
      operationId: 'createTimesheetLine',
      security: [{ OAuth2: ['payroll.timesheets'] }],
    },
  })
  .post('/Timesheets/:TimesheetID/Approve', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TimesheetsModel.approveTimesheetParams,
    headers: TimesheetsModel.approveTimesheetHeaders,
    response: { 200: 'TimesheetObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollAuV2'],
      summary: 'Approves a specific timesheet',
      operationId: 'approveTimesheet',
      security: [{ OAuth2: ['payroll.timesheets'] }],
    },
  })
  .post('/Timesheets/:TimesheetID/RevertToDraft', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TimesheetsModel.revertTimesheetParams,
    headers: TimesheetsModel.revertTimesheetHeaders,
    response: { 200: 'TimesheetObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollAuV2'],
      summary: 'Reverts a specific timesheet to draft',
      operationId: 'revertTimesheet',
      security: [{ OAuth2: ['payroll.timesheets'] }],
    },
  })
  .put('/Timesheets/:TimesheetID/Lines/:TimesheetLineID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TimesheetsModel.updateTimesheetLineParams,
    headers: TimesheetsModel.updateTimesheetLineHeaders,
    body: 'TimesheetLine',
    response: { 200: 'TimesheetLineObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollAuV2'],
      summary: 'Updates a specific timesheet line for a specific timesheet',
      operationId: 'updateTimesheetLine',
      security: [{ OAuth2: ['payroll.timesheets'] }],
    },
  })
  .delete('/Timesheets/:TimesheetID/Lines/:TimesheetLineID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TimesheetsModel.deleteTimesheetLineParams,
    headers: TimesheetsModel.deleteTimesheetLineHeaders,
    response: { 200: 'TimesheetLine', 400: 'Problem' },
    detail: {
      tags: ['PayrollAuV2'],
      summary: 'Deletes a specific timesheet line',
      operationId: 'deleteTimesheetLine',
      security: [{ OAuth2: ['payroll.timesheets'] }],
    },
  })
