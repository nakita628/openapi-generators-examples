import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const PaginationSchema = v.pipe(
  v.partial(
    v.object({
      page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      pageSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
      pageCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      itemCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
    }),
  ),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const InvalidFieldSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the field that caused the error'),
        v.metadata({ examples: ['DateOfBirth'] }),
      ),
      reason: v.pipe(
        v.string(),
        v.description('The reason the error occurred'),
        v.metadata({ examples: ['The Date of Birth is required.'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'InvalidField' }),
)

export type InvalidField = v.InferOutput<typeof InvalidFieldSchema>

export const ProblemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('The type of error format'),
          v.metadata({ examples: ['application/problem+json'] }),
        ),
        title: v.pipe(
          v.string(),
          v.description('The type of the error'),
          v.metadata({ examples: ['BadRequest'] }),
        ),
        status: v.pipe(
          v.string(),
          v.description('The error status code'),
          v.metadata({ examples: [400] }),
        ),
        detail: v.pipe(
          v.string(),
          v.description('A description of the error'),
          v.metadata({ examples: ['Validation error occurred.'] }),
        ),
        instance: v.string(),
        invalidFields: v.array(InvalidFieldSchema),
      }),
    ),
    v.description('The object returned for a bad request'),
  ),
  v.metadata({ ref: 'Problem' }),
)

export type Problem = v.InferOutput<typeof ProblemSchema>

export const TimesheetLineSchema = v.pipe(
  v.object({
    timesheetLineID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for a Timesheet Line'),
      ),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The Date that this Timesheet Line is for (YYYY-MM-DD)'),
    ),
    earningsRateID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for the Earnings Rate that the Timesheet is for'),
    ),
    trackingItemID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for the Tracking Item that the Timesheet is for'),
      ),
    ),
    numberOfUnits: v.pipe(v.number(), v.description('The Number of Units of the Timesheet Line')),
  }),
  v.metadata({ ref: 'TimesheetLine' }),
)

export type TimesheetLine = v.InferOutput<typeof TimesheetLineSchema>

export const TimesheetLinesSchema = v.pipe(
  v.array(TimesheetLineSchema),
  v.metadata({ ref: 'TimesheetLines' }),
)

export type TimesheetLines = v.InferOutput<typeof TimesheetLinesSchema>

export const TimesheetSchema = v.pipe(
  v.object({
    timesheetID: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The Xero identifier for a Timesheet'),
      ),
    ),
    payrollCalendarID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for the Payroll Calendar that the Timesheet applies to'),
    ),
    employeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for the Employee that the Timesheet is for'),
    ),
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The Start Date of the Timesheet period (YYYY-MM-DD)'),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The End Date of the Timesheet period (YYYY-MM-DD)'),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['Draft', 'Approved', 'Completed']),
        v.description('Status of the timesheet'),
      ),
    ),
    totalHours: v.optional(v.pipe(v.number(), v.description('The Total Hours of the Timesheet'))),
    updatedDateUTC: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The UTC date time that the Timesheet was last updated'),
      ),
    ),
    timesheetLines: v.optional(TimesheetLinesSchema),
  }),
  v.metadata({ ref: 'Timesheet' }),
)

export type Timesheet = v.InferOutput<typeof TimesheetSchema>

export const TimesheetsSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      timesheets: v.array(TimesheetSchema),
    }),
  ),
  v.metadata({ ref: 'Timesheets' }),
)

export type Timesheets = v.InferOutput<typeof TimesheetsSchema>

export const TimesheetObjectSchema = v.pipe(
  v.partial(
    v.object({ pagination: PaginationSchema, problem: ProblemSchema, timesheet: TimesheetSchema }),
  ),
  v.metadata({ ref: 'TimesheetObject' }),
)

export type TimesheetObject = v.InferOutput<typeof TimesheetObjectSchema>

export const TimesheetLineObjectSchema = v.pipe(
  v.partial(
    v.object({
      pagination: PaginationSchema,
      problem: ProblemSchema,
      timesheetLine: TimesheetLineSchema,
    }),
  ),
  v.metadata({ ref: 'TimesheetLineObject' }),
)

export type TimesheetLineObject = v.InferOutput<typeof TimesheetLineObjectSchema>

export const RequiredHeaderParamsSchema = resolver(v.string())
export const IdempotencyKeyParamsSchema = resolver(v.string())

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
