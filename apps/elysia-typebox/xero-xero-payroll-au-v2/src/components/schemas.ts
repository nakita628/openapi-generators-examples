import { t } from 'elysia'

export const PaginationSchema = t.Object({
  page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
  pageCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  itemCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })),
})

export const InvalidFieldSchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'DateOfBirth',
      description: 'The name of the field that caused the error',
    }),
  ),
  reason: t.Optional(
    t.String({
      example: 'The Date of Birth is required.',
      description: 'The reason the error occurred',
    }),
  ),
})

export const ProblemSchema = t.Object(
  {
    type: t.Optional(
      t.String({ example: 'application/problem+json', description: 'The type of error format' }),
    ),
    title: t.Optional(t.String({ example: 'BadRequest', description: 'The type of the error' })),
    status: t.Optional(t.String({ example: 400, description: 'The error status code' })),
    detail: t.Optional(
      t.String({
        example: 'Validation error occurred.',
        description: 'A description of the error',
      }),
    ),
    instance: t.Optional(t.String()),
    invalidFields: t.Optional(t.Array(InvalidFieldSchema)),
  },
  { description: 'The object returned for a bad request' },
)

export const TimesheetLineSchema = t.Object({
  timesheetLineID: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for a Timesheet Line' }),
  ),
  date: t.Date({ description: 'The Date that this Timesheet Line is for (YYYY-MM-DD)' }),
  earningsRateID: t.String({
    format: 'uuid',
    description: 'The Xero identifier for the Earnings Rate that the Timesheet is for',
  }),
  trackingItemID: t.Optional(
    t.String({
      format: 'uuid',
      description: 'The Xero identifier for the Tracking Item that the Timesheet is for',
    }),
  ),
  numberOfUnits: t.Number({
    format: 'double',
    description: 'The Number of Units of the Timesheet Line',
  }),
})

export const TimesheetLinesSchema = t.Array(TimesheetLineSchema)

export const TimesheetSchema = t.Object({
  timesheetID: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for a Timesheet' }),
  ),
  payrollCalendarID: t.String({
    format: 'uuid',
    description: 'The Xero identifier for the Payroll Calendar that the Timesheet applies to',
  }),
  employeeID: t.String({
    format: 'uuid',
    description: 'The Xero identifier for the Employee that the Timesheet is for',
  }),
  startDate: t.Date({ description: 'The Start Date of the Timesheet period (YYYY-MM-DD)' }),
  endDate: t.Date({ description: 'The End Date of the Timesheet period (YYYY-MM-DD)' }),
  status: t.Optional(
    t.UnionEnum(['Draft', 'Approved', 'Completed'], {
      description: 'Status of the timesheet',
      default: undefined,
    }),
  ),
  totalHours: t.Optional(
    t.Number({ format: 'double', description: 'The Total Hours of the Timesheet' }),
  ),
  updatedDateUTC: t.Optional(
    t.Date({ description: 'The UTC date time that the Timesheet was last updated' }),
  ),
  timesheetLines: t.Optional(TimesheetLinesSchema),
})

export const TimesheetsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  timesheets: t.Optional(t.Array(TimesheetSchema)),
})

export const TimesheetObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  timesheet: t.Optional(TimesheetSchema),
})

export const TimesheetLineObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  timesheetLine: t.Optional(TimesheetLineSchema),
})
