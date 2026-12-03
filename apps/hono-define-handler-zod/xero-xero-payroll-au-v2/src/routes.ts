import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PaginationSchema = z.object({
  page: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  pageSize: z
    .int()
    .meta({ examples: [10] })
    .exactOptional(),
  pageCount: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  itemCount: z
    .int()
    .meta({ examples: [2] })
    .exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const InvalidFieldSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The name of the field that caused the error', examples: ['DateOfBirth'] })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description: 'The reason the error occurred',
      examples: ['The Date of Birth is required.'],
    })
    .exactOptional(),
})

export type InvalidField = z.infer<typeof InvalidFieldSchema>

export const ProblemSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of error format', examples: ['application/problem+json'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The type of the error', examples: ['BadRequest'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The error status code', examples: [400] })
      .exactOptional(),
    detail: z
      .string()
      .meta({ description: 'A description of the error', examples: ['Validation error occurred.'] })
      .exactOptional(),
    instance: z.string().exactOptional(),
    invalidFields: z.array(InvalidFieldSchema).exactOptional(),
  })
  .meta({ description: 'The object returned for a bad request' })

export type Problem = z.infer<typeof ProblemSchema>

export const TimesheetLineSchema = z.object({
  timesheetLineID: z
    .uuid()
    .meta({ description: 'The Xero identifier for a Timesheet Line' })
    .exactOptional(),
  date: z.iso.date().meta({ description: 'The Date that this Timesheet Line is for (YYYY-MM-DD)' }),
  earningsRateID: z
    .uuid()
    .meta({ description: 'The Xero identifier for the Earnings Rate that the Timesheet is for' }),
  trackingItemID: z
    .uuid()
    .meta({ description: 'The Xero identifier for the Tracking Item that the Timesheet is for' })
    .exactOptional(),
  numberOfUnits: z.number().meta({ description: 'The Number of Units of the Timesheet Line' }),
})

export type TimesheetLine = z.infer<typeof TimesheetLineSchema>

export const TimesheetLinesSchema = z.array(TimesheetLineSchema)

export type TimesheetLines = z.infer<typeof TimesheetLinesSchema>

export const TimesheetSchema = z.object({
  timesheetID: z
    .uuid()
    .meta({ description: 'The Xero identifier for a Timesheet' })
    .exactOptional(),
  payrollCalendarID: z
    .uuid()
    .meta({
      description: 'The Xero identifier for the Payroll Calendar that the Timesheet applies to',
    }),
  employeeID: z
    .uuid()
    .meta({ description: 'The Xero identifier for the Employee that the Timesheet is for' }),
  startDate: z.iso
    .date()
    .meta({ description: 'The Start Date of the Timesheet period (YYYY-MM-DD)' }),
  endDate: z.iso.date().meta({ description: 'The End Date of the Timesheet period (YYYY-MM-DD)' }),
  status: z
    .enum(['Draft', 'Approved', 'Completed'])
    .meta({ description: 'Status of the timesheet' })
    .exactOptional(),
  totalHours: z.number().meta({ description: 'The Total Hours of the Timesheet' }).exactOptional(),
  updatedDateUTC: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The UTC date time that the Timesheet was last updated' })
    .exactOptional(),
  timesheetLines: TimesheetLinesSchema.exactOptional(),
})

export type Timesheet = z.infer<typeof TimesheetSchema>

export const TimesheetsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  timesheets: z.array(TimesheetSchema).exactOptional(),
})

export type Timesheets = z.infer<typeof TimesheetsSchema>

export const TimesheetObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  timesheet: TimesheetSchema.exactOptional(),
})

export type TimesheetObject = z.infer<typeof TimesheetObjectSchema>

export const TimesheetLineObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  timesheetLine: TimesheetLineSchema.exactOptional(),
})

export type TimesheetLineObject = z.infer<typeof TimesheetLineObjectSchema>

export const RequiredHeaderParamsSchema = z.string()
export const IdempotencyKeyParamsSchema = z.string()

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
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    status: z.string().exactOptional(),
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TimesheetsSchema,
})

export const postTimesheetsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: TimesheetSchema,
  response: TimesheetObjectSchema,
})

export const getTimesheetsTimesheetIDHandler = defineHandler({
  param: z.object({ TimesheetID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TimesheetObjectSchema,
})

export const deleteTimesheetsTimesheetIDHandler = defineHandler({
  param: z.object({ TimesheetID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TimesheetLineSchema,
})

export const postTimesheetsTimesheetIDLinesHandler = defineHandler({
  param: z.object({ TimesheetID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: TimesheetLineSchema,
  response: TimesheetLineObjectSchema,
})

export const postTimesheetsTimesheetIDApproveHandler = defineHandler({
  param: z.object({ TimesheetID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: TimesheetObjectSchema,
})

export const postTimesheetsTimesheetIDRevertToDraftHandler = defineHandler({
  param: z.object({ TimesheetID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  response: TimesheetObjectSchema,
})

export const putTimesheetsTimesheetIDLinesTimesheetLineIDHandler = defineHandler({
  param: z.object({ TimesheetID: z.uuid(), TimesheetLineID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: TimesheetLineSchema,
  response: TimesheetLineObjectSchema,
})

export const deleteTimesheetsTimesheetIDLinesTimesheetLineIDHandler = defineHandler({
  param: z.object({ TimesheetID: z.uuid(), TimesheetLineID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TimesheetLineSchema,
})
