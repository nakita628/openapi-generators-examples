import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const PaginationSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer({ examples: [1] })),
    pageSize: Type.Optional(Type.Integer({ examples: [10] })),
    pageCount: Type.Optional(Type.Integer({ examples: [1] })),
    itemCount: Type.Optional(Type.Integer({ examples: [2] })),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const InvalidFieldSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the field that caused the error',
        examples: ['DateOfBirth'],
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description: 'The reason the error occurred',
        examples: ['The Date of Birth is required.'],
      }),
    ),
  },
  { ref: 'InvalidField' },
)

export type InvalidField = Static<typeof InvalidFieldSchema>

export const ProblemSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The type of error format',
        examples: ['application/problem+json'],
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The type of the error', examples: ['BadRequest'] }),
    ),
    status: Type.Optional(Type.String({ description: 'The error status code', examples: [400] })),
    detail: Type.Optional(
      Type.String({
        description: 'A description of the error',
        examples: ['Validation error occurred.'],
      }),
    ),
    instance: Type.Optional(Type.String()),
    invalidFields: Type.Optional(Type.Array(InvalidFieldSchema)),
  },
  { ref: 'Problem', description: 'The object returned for a bad request' },
)

export type Problem = Static<typeof ProblemSchema>

export const TimesheetLineSchema = Type.Object(
  {
    timesheetLineID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for a Timesheet Line' }),
    ),
    date: Type.String({
      format: 'date',
      description: 'The Date that this Timesheet Line is for (YYYY-MM-DD)',
    }),
    earningsRateID: Type.String({
      format: 'uuid',
      description: 'The Xero identifier for the Earnings Rate that the Timesheet is for',
    }),
    trackingItemID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero identifier for the Tracking Item that the Timesheet is for',
      }),
    ),
    numberOfUnits: Type.Number({ description: 'The Number of Units of the Timesheet Line' }),
  },
  { ref: 'TimesheetLine' },
)

export type TimesheetLine = Static<typeof TimesheetLineSchema>

export const TimesheetLinesSchema = Type.Array(TimesheetLineSchema, { ref: 'TimesheetLines' })

export type TimesheetLines = Static<typeof TimesheetLinesSchema>

export const TimesheetSchema = Type.Object(
  {
    timesheetID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for a Timesheet' }),
    ),
    payrollCalendarID: Type.String({
      format: 'uuid',
      description: 'The Xero identifier for the Payroll Calendar that the Timesheet applies to',
    }),
    employeeID: Type.String({
      format: 'uuid',
      description: 'The Xero identifier for the Employee that the Timesheet is for',
    }),
    startDate: Type.String({
      format: 'date',
      description: 'The Start Date of the Timesheet period (YYYY-MM-DD)',
    }),
    endDate: Type.String({
      format: 'date',
      description: 'The End Date of the Timesheet period (YYYY-MM-DD)',
    }),
    status: Type.Optional(
      Type.Union([Type.Literal('Draft'), Type.Literal('Approved'), Type.Literal('Completed')], {
        description: 'Status of the timesheet',
      }),
    ),
    totalHours: Type.Optional(Type.Number({ description: 'The Total Hours of the Timesheet' })),
    updatedDateUTC: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The UTC date time that the Timesheet was last updated',
      }),
    ),
    timesheetLines: Type.Optional(TimesheetLinesSchema),
  },
  { ref: 'Timesheet' },
)

export type Timesheet = Static<typeof TimesheetSchema>

export const TimesheetsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    timesheets: Type.Optional(Type.Array(TimesheetSchema)),
  },
  { ref: 'Timesheets' },
)

export type Timesheets = Static<typeof TimesheetsSchema>

export const TimesheetObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    timesheet: Type.Optional(TimesheetSchema),
  },
  { ref: 'TimesheetObject' },
)

export type TimesheetObject = Static<typeof TimesheetObjectSchema>

export const TimesheetLineObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    timesheetLine: Type.Optional(TimesheetLineSchema),
  },
  { ref: 'TimesheetLineObject' },
)

export type TimesheetLineObject = Static<typeof TimesheetLineObjectSchema>

export const RequiredHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdempotencyKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
