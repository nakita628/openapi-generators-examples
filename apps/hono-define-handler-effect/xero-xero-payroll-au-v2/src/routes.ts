import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const PaginationSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  ),
  pageCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  itemCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const InvalidFieldSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field that caused the error',
      jsonSchemaExamples: ['DateOfBirth'],
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason the error occurred',
      jsonSchemaExamples: ['The Date of Birth is required.'],
    }),
  ),
})

export type InvalidField = Schema.Schema.Type<typeof InvalidFieldSchema>

export const ProblemSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of error format',
      jsonSchemaExamples: ['application/problem+json'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the error',
      jsonSchemaExamples: ['BadRequest'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error status code', jsonSchemaExamples: [400] }),
  ),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the error',
      jsonSchemaExamples: ['Validation error occurred.'],
    }),
  ),
  instance: Schema.optionalKey(Schema.String),
  invalidFields: Schema.optionalKey(Schema.Array(InvalidFieldSchema)),
}).annotate({ description: 'The object returned for a bad request' })

export type Problem = Schema.Schema.Type<typeof ProblemSchema>

export const TimesheetLineSchema = Schema.Struct({
  timesheetLineID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for a Timesheet Line',
    }),
  ),
  date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The Date that this Timesheet Line is for (YYYY-MM-DD)' }),
  earningsRateID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The Xero identifier for the Earnings Rate that the Timesheet is for',
  }),
  trackingItemID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for the Tracking Item that the Timesheet is for',
    }),
  ),
  numberOfUnits: Schema.Number.annotate({
    description: 'The Number of Units of the Timesheet Line',
  }),
})

export type TimesheetLine = Schema.Schema.Type<typeof TimesheetLineSchema>

export const TimesheetLinesSchema = Schema.Array(TimesheetLineSchema)

export type TimesheetLines = Schema.Schema.Type<typeof TimesheetLinesSchema>

export const TimesheetSchema = Schema.Struct({
  timesheetID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for a Timesheet',
    }),
  ),
  payrollCalendarID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The Xero identifier for the Payroll Calendar that the Timesheet applies to',
  }),
  employeeID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The Xero identifier for the Employee that the Timesheet is for',
  }),
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The Start Date of the Timesheet period (YYYY-MM-DD)' }),
  endDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The End Date of the Timesheet period (YYYY-MM-DD)' }),
  status: Schema.optionalKey(
    Schema.Literals(['Draft', 'Approved', 'Completed']).annotate({
      description: 'Status of the timesheet',
    }),
  ),
  totalHours: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Total Hours of the Timesheet' }),
  ),
  updatedDateUTC: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The UTC date time that the Timesheet was last updated' }),
  ),
  timesheetLines: Schema.optionalKey(TimesheetLinesSchema),
})

export type Timesheet = Schema.Schema.Type<typeof TimesheetSchema>

export const TimesheetsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  timesheets: Schema.optionalKey(Schema.Array(TimesheetSchema)),
})

export type Timesheets = Schema.Schema.Type<typeof TimesheetsSchema>

export const TimesheetObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  timesheet: Schema.optionalKey(TimesheetSchema),
})

export type TimesheetObject = Schema.Schema.Type<typeof TimesheetObjectSchema>

export const TimesheetLineObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  timesheetLine: Schema.optionalKey(TimesheetLineSchema),
})

export type TimesheetLineObject = Schema.Schema.Type<typeof TimesheetLineObjectSchema>

export const RequiredHeaderParamsSchema = Schema.String
export const IdempotencyKeyParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      filter: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      startDate: Schema.optionalKey(Schema.String),
      endDate: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TimesheetsSchema),
})

export const postTimesheetsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TimesheetSchema),
  response: Schema.toStandardSchemaV1(TimesheetObjectSchema),
})

export const getTimesheetsTimesheetIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TimesheetObjectSchema),
})

export const deleteTimesheetsTimesheetIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TimesheetLineSchema),
})

export const postTimesheetsTimesheetIDLinesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TimesheetLineSchema),
  response: Schema.toStandardSchemaV1(TimesheetLineObjectSchema),
})

export const postTimesheetsTimesheetIDApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TimesheetObjectSchema),
})

export const postTimesheetsTimesheetIDRevertToDraftHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ TimesheetID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TimesheetObjectSchema),
})

export const putTimesheetsTimesheetIDLinesTimesheetLineIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      TimesheetID: Schema.String.check(Schema.isUUID()),
      TimesheetLineID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TimesheetLineSchema),
  response: Schema.toStandardSchemaV1(TimesheetLineObjectSchema),
})

export const deleteTimesheetsTimesheetIDLinesTimesheetLineIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      TimesheetID: Schema.String.check(Schema.isUUID()),
      TimesheetLineID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TimesheetLineSchema),
})
