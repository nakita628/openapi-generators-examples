import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PaginationSchema = type({
  'page?': 'number.integer',
  'pageSize?': 'number.integer',
  'pageCount?': 'number.integer',
  'itemCount?': 'number.integer',
})

export type Pagination = typeof PaginationSchema.infer

export const InvalidFieldSchema = type({
  'name?': type('string').describe('The name of the field that caused the error'),
  'reason?': type('string').describe('The reason the error occurred'),
})

export type InvalidField = typeof InvalidFieldSchema.infer

export const ProblemSchema = type({
  'type?': type('string').describe('The type of error format'),
  'title?': type('string').describe('The type of the error'),
  'status?': type('string').describe('The error status code'),
  'detail?': type('string').describe('A description of the error'),
  'instance?': 'string',
  'invalidFields?': type(InvalidFieldSchema).array(),
}).describe('The object returned for a bad request')

export type Problem = typeof ProblemSchema.infer

export const TimesheetLineSchema = type({
  'timesheetLineID?': type('string.uuid').describe('The Xero identifier for a Timesheet Line'),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The Date that this Timesheet Line is for (YYYY-MM-DD)'),
  earningsRateID: type('string.uuid').describe(
    'The Xero identifier for the Earnings Rate that the Timesheet is for',
  ),
  'trackingItemID?': type('string.uuid').describe(
    'The Xero identifier for the Tracking Item that the Timesheet is for',
  ),
  numberOfUnits: type('number').describe('The Number of Units of the Timesheet Line'),
})

export type TimesheetLine = typeof TimesheetLineSchema.infer

export const TimesheetLinesSchema = type(TimesheetLineSchema).array()

export type TimesheetLines = typeof TimesheetLinesSchema.infer

export const TimesheetSchema = type({
  'timesheetID?': type('string.uuid').describe('The Xero identifier for a Timesheet'),
  payrollCalendarID: type('string.uuid').describe(
    'The Xero identifier for the Payroll Calendar that the Timesheet applies to',
  ),
  employeeID: type('string.uuid').describe(
    'The Xero identifier for the Employee that the Timesheet is for',
  ),
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The Start Date of the Timesheet period (YYYY-MM-DD)'),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The End Date of the Timesheet period (YYYY-MM-DD)'),
  'status?': type("'Draft' | 'Approved' | 'Completed'").describe('Status of the timesheet'),
  'totalHours?': type('number').describe('The Total Hours of the Timesheet'),
  'updatedDateUTC?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date time that the Timesheet was last updated'),
  'timesheetLines?': TimesheetLinesSchema,
})

export type Timesheet = typeof TimesheetSchema.infer

export const TimesheetsSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'timesheets?': type(TimesheetSchema).array(),
})

export type Timesheets = typeof TimesheetsSchema.infer

export const TimesheetObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'timesheet?': TimesheetSchema,
})

export type TimesheetObject = typeof TimesheetObjectSchema.infer

export const TimesheetLineObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'timesheetLine?': TimesheetLineSchema,
})

export type TimesheetLineObject = typeof TimesheetLineObjectSchema.infer

export const RequiredHeaderParamsSchema = type('string')
export const IdempotencyKeyParamsSchema = type('string')

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description:
    'For more information visit https://developer.xero.com/documentation/oauth2/overview',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://login.xero.com/identity/connect/authorize',
      tokenUrl: 'https://identity.xero.com/connect/token',
      scopes: {
        'payroll.timesheets': 'Grant read-write access to payroll timesheets',
        'payroll.timesheets.read': 'Grant read-only access to payroll timesheets',
      },
    },
  },
}

export const getTimesheetsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'status?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TimesheetsSchema['~standard'] },
})

export const postTimesheetsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TimesheetSchema['~standard'] },
  response: { '~standard': TimesheetObjectSchema['~standard'] },
})

export const getTimesheetsTimesheetIDHandler = defineHandler({
  param: { '~standard': type({ TimesheetID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TimesheetObjectSchema['~standard'] },
})

export const deleteTimesheetsTimesheetIDHandler = defineHandler({
  param: { '~standard': type({ TimesheetID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TimesheetLineSchema['~standard'] },
})

export const postTimesheetsTimesheetIDLinesHandler = defineHandler({
  param: { '~standard': type({ TimesheetID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TimesheetLineSchema['~standard'] },
  response: { '~standard': TimesheetLineObjectSchema['~standard'] },
})

export const postTimesheetsTimesheetIDApproveHandler = defineHandler({
  param: { '~standard': type({ TimesheetID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': TimesheetObjectSchema['~standard'] },
})

export const postTimesheetsTimesheetIDRevertToDraftHandler = defineHandler({
  param: { '~standard': type({ TimesheetID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': TimesheetObjectSchema['~standard'] },
})

export const putTimesheetsTimesheetIDLinesTimesheetLineIDHandler = defineHandler({
  param: {
    '~standard': type({ TimesheetID: 'string.uuid', TimesheetLineID: 'string.uuid' })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TimesheetLineSchema['~standard'] },
  response: { '~standard': TimesheetLineObjectSchema['~standard'] },
})

export const deleteTimesheetsTimesheetIDLinesTimesheetLineIDHandler = defineHandler({
  param: {
    '~standard': type({ TimesheetID: 'string.uuid', TimesheetLineID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TimesheetLineSchema['~standard'] },
})
