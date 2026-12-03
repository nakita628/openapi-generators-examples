import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PaginationSchema = v.partial(
  v.object({
    page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    pageSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
    pageCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    itemCount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const InvalidFieldSchema = v.partial(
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
)

export type InvalidField = v.InferOutput<typeof InvalidFieldSchema>

export const ProblemSchema = v.pipe(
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
)

export type Problem = v.InferOutput<typeof ProblemSchema>

export const AddressSchema = v.object({
  addressLine1: v.pipe(
    v.string(),
    v.description('Address line 1 for employee home address'),
    v.metadata({ examples: ['19 Taranaki Street'] }),
  ),
  addressLine2: v.optional(
    v.pipe(
      v.string(),
      v.description('Address line 2 for employee home address'),
      v.metadata({ examples: ['Apt 4'] }),
    ),
  ),
  city: v.pipe(
    v.string(),
    v.description('Suburb for employee home address'),
    v.metadata({ examples: ['Wellington'] }),
  ),
  suburb: v.optional(
    v.pipe(
      v.string(),
      v.description('Suburb for employee home address'),
      v.metadata({ examples: ['Te Aro'] }),
    ),
  ),
  postCode: v.pipe(
    v.string(),
    v.description('PostCode for employee home address'),
    v.metadata({ examples: [6011] }),
  ),
  countryName: v.optional(
    v.pipe(
      v.string(),
      v.description('Country of HomeAddress'),
      v.metadata({ examples: ['NEW ZEALAND'] }),
    ),
  ),
})

export type Address = v.InferOutput<typeof AddressSchema>

export const EmployeeSchema = v.object({
  employeeID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for the employee'),
      v.metadata({ examples: ['d90457c4-f1be-4f2e-b4e3-f766390a7e30'] }),
    ),
  ),
  title: v.optional(
    v.pipe(v.string(), v.description('Title of the employee'), v.metadata({ examples: ['Mrs'] })),
  ),
  firstName: v.pipe(
    v.string(),
    v.description('First name of employee'),
    v.metadata({ examples: ['Karen'] }),
  ),
  lastName: v.pipe(
    v.string(),
    v.description('Last name of employee'),
    v.metadata({ examples: ['Jones'] }),
  ),
  dateOfBirth: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Date of birth of the employee (YYYY-MM-DD)'),
    v.metadata({ examples: ['2019-01-02'] }),
  ),
  address: AddressSchema,
  email: v.optional(
    v.pipe(
      v.string(),
      v.description('The email address for the employee'),
      v.metadata({ examples: ['developer@me.com'] }),
    ),
  ),
  gender: v.optional(
    v.pipe(
      v.picklist(['M', 'F']),
      v.description('The employee’s gender'),
      v.metadata({ examples: ['F'] }),
    ),
  ),
  phoneNumber: v.optional(
    v.pipe(
      v.string(),
      v.description('Employee phone number'),
      v.metadata({ examples: ['415-555-1212'] }),
    ),
  ),
  startDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Employment start date of the employee at the time it was requested'),
      v.metadata({ examples: ['2020-01-19'] }),
    ),
  ),
  endDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Employment end date of the employee at the time it was requested'),
      v.metadata({ examples: ['2020-01-19'] }),
    ),
  ),
  payrollCalendarID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for the payroll calendar of the employee'),
    ),
  ),
  updatedDateUTC: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC timestamp of last update to the employee'),
    ),
  ),
  createdDateUTC: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC timestamp when the employee was created in Xero'),
    ),
  ),
  jobTitle: v.optional(
    v.pipe(
      v.string(),
      v.description("Employee's job title"),
      v.metadata({ examples: ['General Manager'] }),
    ),
  ),
  engagementType: v.optional(
    v.pipe(
      v.string(),
      v.description('Engagement type of the employee'),
      v.metadata({ examples: ['Permanent'] }),
    ),
  ),
  fixedTermEndDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('End date for an employee with a fixed-term engagement type'),
      v.metadata({ examples: ['2020-01-19'] }),
    ),
  ),
})

export type Employee = v.InferOutput<typeof EmployeeSchema>

export const EmployeesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    employees: v.array(EmployeeSchema),
  }),
)

export type Employees = v.InferOutput<typeof EmployeesSchema>

export const EmployeeObjectSchema = v.partial(
  v.object({ pagination: PaginationSchema, employee: EmployeeSchema, problem: ProblemSchema }),
)

export type EmployeeObject = v.InferOutput<typeof EmployeeObjectSchema>

export const EmploymentSchema = v.object({
  payrollCalendarID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Xero unique identifier for the payroll calendar of the employee'),
  ),
  payRunCalendarID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Xero unique identifier for the payrun calendar for the employee (Deprecated in version 1.1.6)',
      ),
    ),
  ),
  startDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Start date of the employment (YYYY-MM-DD)'),
  ),
  engagementType: v.pipe(
    v.string(),
    v.description('Engagement type of the employee'),
    v.metadata({ examples: ['Permanent'] }),
  ),
  fixedTermEndDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('End date for an employee with a fixed-term engagement type'),
      v.metadata({ examples: ['2020-01-19'] }),
    ),
  ),
})

export type Employment = v.InferOutput<typeof EmploymentSchema>

export const EmploymentObjectSchema = v.partial(
  v.object({ pagination: PaginationSchema, problem: ProblemSchema, employment: EmploymentSchema }),
)

export type EmploymentObject = v.InferOutput<typeof EmploymentObjectSchema>

export const TaxCodeSchema = v.pipe(
  v.picklist([
    'ND',
    'M',
    'ME',
    'MSL',
    'MESL',
    'SB',
    'S',
    'SH',
    'ST',
    'SBSL',
    'SSL',
    'SHSL',
    'STSL',
    'WT',
    'CAE',
    'EDW',
    'NSW',
    'STC',
    'STCSL',
  ]),
  v.description('Tax codes used for employee tax'),
)

export type TaxCode = v.InferOutput<typeof TaxCodeSchema>

export const EmployeeTaxSchema = v.partial(
  v.object({
    irdNumber: v.pipe(
      v.string(),
      v.description('The IRD Number.'),
      v.metadata({ examples: [111111111] }),
    ),
    taxCode: TaxCodeSchema,
    specialTaxRatePercentage: v.pipe(
      v.number(),
      v.description('Special tax rate percentage.'),
      v.metadata({ examples: [17.5] }),
    ),
    hasSpecialStudentLoanRate: v.pipe(
      v.boolean(),
      v.description('Does the employee have a special student loan rate?'),
      v.metadata({ examples: [true] }),
    ),
    specialStudentLoanRatePercentage: v.pipe(
      v.number(),
      v.description('The employee student loan rate percentage.'),
      v.metadata({ examples: [2] }),
    ),
    isEligibleForKiwiSaver: v.pipe(
      v.boolean(),
      v.description(
        'The employee eligibility for KiwiSaver. Deprecated, replaced by kiwiSaverStatus. Omit this field from POST requests.',
      ),
      v.metadata({ examples: [true], deprecated: true }),
    ),
    esctRatePercentage: v.pipe(
      v.number(),
      v.description('Employer superannuation contribution tax rate.'),
      v.metadata({ examples: [1] }),
    ),
    kiwiSaverContributions: v.pipe(
      v.picklist([
        'MakeContributions',
        'OptOut',
        'OnAContributionsHoliday',
        'OnASavingsSuspension',
        'NotCurrentlyAKiwiSaverMember',
      ]),
      v.description(
        "Contribution Option which can be 'MakeContributions' 'OptOut', 'OnAContributionsHoliday', 'OnASavingsSuspension', 'NotCurrentlyAKiwiSaverMember' for employees without a KiwiSaver membership",
      ),
      v.metadata({ examples: ['MakeContributions'] }),
    ),
    kiwiSaverStatus: v.pipe(
      v.picklist([
        'ActiveKiwiSaverMember',
        'AutomaticallyEnrolledIntoKiwiSaver',
        'EmployedForLessThan28Days',
        'NotRequiredToBeAutomaticallyEnrolled',
        'OptedIntoKiwiSaver',
        'NotEligibleForKiwiSaver',
      ]),
      v.description(
        'KiwiSaver eligibility. Required in POST requests for all tax codes except WT and NSW.',
      ),
      v.metadata({ examples: ['ActiveKiwiSaverMember'] }),
    ),
    kiwiSaverEmployeeContributionRatePercentage: v.pipe(
      v.number(),
      v.description('Employee Contribution percentage.'),
      v.metadata({ examples: [4] }),
    ),
    kiwiSaverEmployerContributionRatePercentage: v.pipe(
      v.number(),
      v.description('Employer Contribution percentage.'),
      v.metadata({ examples: [10] }),
    ),
    kiwiSaverEmployerSalarySacrificeContributionRatePercentage: v.pipe(
      v.number(),
      v.description('Employer Contribution through Salary Sacrifice percentage.'),
      v.metadata({ examples: [2] }),
    ),
    kiwiSaverOptOutDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Opt Out Date.'),
      v.metadata({ examples: ['2020-06-01T00:00:00'] }),
    ),
    kiwiSaverContributionHolidayEndDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Contribution holiday expiry date or end date.'),
      v.metadata({ examples: ['2019-06-01T00:00:00'] }),
    ),
    hasStudentLoanBalance: v.pipe(
      v.boolean(),
      v.description(
        'Does the employee have a remaining student loan balance? Set a remaining balance if you have received a letter from IR.',
      ),
      v.metadata({ examples: [false] }),
    ),
    studentLoanBalance: v.pipe(
      v.number(),
      v.description("The employee's student loan balance shown on the letter from IR."),
      v.metadata({ examples: [30] }),
    ),
    studentLoanAsAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date of the letter from IR.'),
      v.metadata({ examples: ['2020-07-01T00:00:00'] }),
    ),
    registeredForGST: v.pipe(
      v.boolean(),
      v.description(
        'Is the employee registered for GST? Required in POST requests when taxCode is WT.',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type EmployeeTax = v.InferOutput<typeof EmployeeTaxSchema>

export const EmployeeTaxObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    employeeTax: EmployeeTaxSchema,
  }),
)

export type EmployeeTaxObject = v.InferOutput<typeof EmployeeTaxObjectSchema>

export const EmployeeOpeningBalanceSchema = v.partial(
  v.object({
    periodEndDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The opening balance period end date.'),
      v.metadata({ examples: ['2020-07-01T00:00:00'] }),
    ),
    daysPaid: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The paid number of days.'),
    ),
    unpaidWeeks: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The number of unpaid weeks.'),
    ),
    grossEarnings: v.pipe(v.number(), v.description('The gross earnings during the period.')),
  }),
)

export type EmployeeOpeningBalance = v.InferOutput<typeof EmployeeOpeningBalanceSchema>

export const EmployeeOpeningBalancesObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    openingBalances: v.array(EmployeeOpeningBalanceSchema),
  }),
)

export type EmployeeOpeningBalancesObject = v.InferOutput<
  typeof EmployeeOpeningBalancesObjectSchema
>

export const EmployeeOpeningBalancesSchema = v.array(EmployeeOpeningBalanceSchema)

export type EmployeeOpeningBalances = v.InferOutput<typeof EmployeeOpeningBalancesSchema>

export const LeavePeriodSchema = v.partial(
  v.object({
    periodStartDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The Pay Period Start Date (YYYY-MM-DD)'),
    ),
    periodEndDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The Pay Period End Date (YYYY-MM-DD)'),
    ),
    numberOfUnits: v.pipe(v.number(), v.description('The Number of Units for the leave')),
    numberOfUnitsTaken: v.pipe(
      v.number(),
      v.description('The number of units taken for the leave'),
    ),
    typeOfUnits: v.pipe(v.string(), v.description('The type of units paid for the leave')),
    typeOfUnitsTaken: v.pipe(v.string(), v.description('The type of units taken for the leave')),
    periodStatus: v.pipe(
      v.picklist(['Approved', 'Completed', 'Estimated']),
      v.description('Status of leave'),
    ),
  }),
)

export type LeavePeriod = v.InferOutput<typeof LeavePeriodSchema>

export const EmployeeLeaveSchema = v.object({
  leaveID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for LeaveType'),
    ),
  ),
  leaveTypeID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The Xero identifier for LeaveType'),
  ),
  description: v.pipe(v.string(), v.description('The description of the leave  (max length = 50)')),
  startDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Start date of the leave (YYYY-MM-DD)'),
  ),
  endDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('End date of the leave (YYYY-MM-DD)'),
  ),
  periods: v.optional(
    v.pipe(
      v.array(LeavePeriodSchema),
      v.description(
        'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
      ),
    ),
  ),
  updatedDateUTC: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC timestamp of last update to the leave type note'),
    ),
  ),
})

export type EmployeeLeave = v.InferOutput<typeof EmployeeLeaveSchema>

export const EmployeeLeavesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    leave: v.array(EmployeeLeaveSchema),
  }),
)

export type EmployeeLeaves = v.InferOutput<typeof EmployeeLeavesSchema>

export const EmployeeLeaveObjectSchema = v.partial(
  v.object({ pagination: PaginationSchema, problem: ProblemSchema, leave: EmployeeLeaveSchema }),
)

export type EmployeeLeaveObject = v.InferOutput<typeof EmployeeLeaveObjectSchema>

export const LeavePeriodsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    periods: v.array(LeavePeriodSchema),
  }),
)

export type LeavePeriods = v.InferOutput<typeof LeavePeriodsSchema>

export const EmployeeLeaveBalanceSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the leave type.'),
      v.metadata({ examples: ['Holiday'] }),
    ),
    leaveTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for leave type'),
    ),
    balance: v.pipe(
      v.number(),
      v.description('The employees current balance for the corresponding leave type.'),
    ),
    typeOfUnits: v.pipe(
      v.string(),
      v.description('The type of the units of the leave.'),
      v.metadata({ examples: ['hours'] }),
    ),
  }),
)

export type EmployeeLeaveBalance = v.InferOutput<typeof EmployeeLeaveBalanceSchema>

export const EmployeeLeaveBalancesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    leaveBalances: v.array(EmployeeLeaveBalanceSchema),
  }),
)

export type EmployeeLeaveBalances = v.InferOutput<typeof EmployeeLeaveBalancesSchema>

export const EmployeeStatutoryLeaveBalanceSchema = v.partial(
  v.object({
    leaveType: v.pipe(
      v.picklist(['Sick', 'Adoption', 'Maternity', 'Paternity', 'Sharedparental']),
      v.description('The type of statutory leave'),
    ),
    balanceRemaining: v.pipe(
      v.number(),
      v.description('The balance remaining for the corresponding leave type as of specified date.'),
    ),
    units: v.pipe(v.literal('Hours'), v.description('The units will be "Hours"')),
  }),
)

export type EmployeeStatutoryLeaveBalance = v.InferOutput<
  typeof EmployeeStatutoryLeaveBalanceSchema
>

export const EmployeeStatutoryLeaveBalanceObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    leaveBalance: EmployeeStatutoryLeaveBalanceSchema,
  }),
)

export type EmployeeStatutoryLeaveBalanceObject = v.InferOutput<
  typeof EmployeeStatutoryLeaveBalanceObjectSchema
>

export const EmployeeStatutoryLeaveSummarySchema = v.partial(
  v.object({
    statutoryLeaveID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier (guid) of a statutory leave.'),
    ),
    employeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier (guid) of the employee'),
    ),
    type: v.pipe(
      v.picklist(['Sick', 'Adoption', 'Maternity', 'Paternity', 'Sharedparental']),
      v.description('The category of statutory leave'),
    ),
    startDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date when the leave starts'),
    ),
    endDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date when the leave ends'),
    ),
    isEntitled: v.pipe(
      v.boolean(),
      v.description('Whether the leave was entitled to receive payment'),
    ),
    status: v.pipe(
      v.picklist(['Pending', 'In-Progress', 'Completed']),
      v.description('The status of the leave'),
    ),
  }),
)

export type EmployeeStatutoryLeaveSummary = v.InferOutput<
  typeof EmployeeStatutoryLeaveSummarySchema
>

export const EmployeeStatutoryLeavesSummariesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    statutoryLeaves: v.array(EmployeeStatutoryLeaveSummarySchema),
  }),
)

export type EmployeeStatutoryLeavesSummaries = v.InferOutput<
  typeof EmployeeStatutoryLeavesSummariesSchema
>

export const EmployeeStatutorySickLeaveSchema = v.object({
  statutoryLeaveID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier (guid) of a statutory leave'),
    ),
  ),
  employeeID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique identifier (guid) of the employee'),
  ),
  leaveTypeID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      'The unique identifier (guid) of the "Statutory Sick Leave (non-pensionable)" pay item',
    ),
  ),
  startDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The date when the leave starts'),
  ),
  endDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The date when the leave ends'),
  ),
  type: v.optional(
    v.pipe(
      v.string(),
      v.description('the type of statutory leave'),
      v.metadata({ examples: ['Sick'] }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description('the type of statutory leave'),
      v.metadata({ examples: ['Pending'] }),
    ),
  ),
  workPattern: v.pipe(
    v.array(v.string()),
    v.description(
      'The days of the work week the employee is scheduled to work at the time the leave is taken',
    ),
  ),
  isPregnancyRelated: v.pipe(
    v.boolean(),
    v.description('Whether the sick leave was pregnancy related'),
  ),
  sufficientNotice: v.pipe(
    v.boolean(),
    v.description(
      'Whether the employee provided sufficient notice and documentation as required by the employer supporting the sick leave request',
    ),
  ),
  isEntitled: v.optional(
    v.pipe(v.boolean(), v.description('Whether the leave was entitled to receive payment')),
  ),
  entitlementWeeksRequested: v.optional(
    v.pipe(v.number(), v.description('The amount of requested time (in weeks)')),
  ),
  entitlementWeeksQualified: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The amount of statutory sick leave time off (in weeks) that is available to take at the time the leave was requested',
      ),
    ),
  ),
  entitlementWeeksRemaining: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'A calculated amount of time (in weeks) that remains for the statutory sick leave period',
      ),
    ),
  ),
  overlapsWithOtherLeave: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Whether another leave (Paternity, Shared Parental specifically) occurs during the requested leave's period. While this is allowed it could affect payment amounts",
      ),
    ),
  ),
  entitlementFailureReasons: v.optional(
    v.pipe(
      v.array(
        v.picklist([
          'UnableToCalculateAwe',
          'AweLowerThanLel',
          'NotQualifiedInPreviousPiw',
          'ExceededMaximumEntitlementWeeksOfSsp',
          'ExceededMaximumDurationOfPiw',
          'SufficientNoticeNotGiven',
        ]),
      ),
      v.description(
        'If the leave requested was considered "not entitled", the reasons why are listed here.',
      ),
    ),
  ),
})

export type EmployeeStatutorySickLeave = v.InferOutput<typeof EmployeeStatutorySickLeaveSchema>

export const EmployeeStatutorySickLeavesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    statutorySickLeave: v.array(EmployeeStatutorySickLeaveSchema),
  }),
)

export type EmployeeStatutorySickLeaves = v.InferOutput<typeof EmployeeStatutorySickLeavesSchema>

export const EmployeeStatutorySickLeaveObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    statutorySickLeave: EmployeeStatutorySickLeaveSchema,
  }),
)

export type EmployeeStatutorySickLeaveObject = v.InferOutput<
  typeof EmployeeStatutorySickLeaveObjectSchema
>

export const EmployeeLeaveTypeSchema = v.partial(
  v.object({
    leaveTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for leave type'),
    ),
    scheduleOfAccrual: v.pipe(
      v.picklist([
        'AnnuallyAfter6Months',
        'OnAnniversaryDate',
        'PercentageOfGrossEarnings',
        'NoAccruals',
      ]),
      v.description('The schedule of accrual'),
    ),
    unitsAccruedAnnually: v.pipe(
      v.number(),
      v.description(
        'The number of units accrued for the leave annually. This is 0 when the ScheduleOfAccrual chosen is "NoAccruals"',
      ),
    ),
    typeOfUnitsToAccrue: v.pipe(
      v.string(),
      v.description('The type of units accrued for the leave annually'),
    ),
    maximumToAccrue: v.pipe(
      v.number(),
      v.description('The maximum number of units that can be accrued for the leave'),
    ),
    openingBalance: v.pipe(
      v.number(),
      v.description(
        'The initial number of units assigned when the leave was added to the employee',
      ),
    ),
    openingBalanceTypeOfUnits: v.pipe(
      v.string(),
      v.description('The type of units for the opening balance'),
    ),
    rateAccruedHourly: v.pipe(v.number(), v.description('not supported in Payroll NZ')),
    percentageOfGrossEarnings: v.pipe(
      v.number(),
      v.description(
        'Specific for scheduleOfAccrual having percentage of gross earnings. Identifies how much percentage of gross earnings is accrued per pay period.',
      ),
    ),
    includeHolidayPayEveryPay: v.pipe(
      v.boolean(),
      v.description(
        'Specific to Holiday pay. Flag determining if pay for leave type is added on each pay run.',
      ),
    ),
    showAnnualLeaveInAdvance: v.pipe(
      v.boolean(),
      v.description(
        'Specific to Annual Leave. Flag to include leave available to take in advance in the balance in the payslip',
      ),
    ),
    annualLeaveTotalAmountPaid: v.pipe(
      v.number(),
      v.description('Specific to Annual Leave. Annual leave balance in dollars'),
    ),
    scheduleOfAccrualDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date when an employee becomes entitled to their accrual.'),
      v.metadata({ examples: ['2020-01-19'] }),
    ),
  }),
)

export type EmployeeLeaveType = v.InferOutput<typeof EmployeeLeaveTypeSchema>

export const EmployeeLeaveTypesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    leaveTypes: v.array(EmployeeLeaveTypeSchema),
  }),
)

export type EmployeeLeaveTypes = v.InferOutput<typeof EmployeeLeaveTypesSchema>

export const EmployeeLeaveSetupSchema = v.partial(
  v.object({
    includeHolidayPay: v.pipe(
      v.boolean(),
      v.description('Identifier if holiday pay will be included in each payslip'),
      v.metadata({ examples: [false] }),
    ),
    holidayPayOpeningBalance: v.pipe(
      v.number(),
      v.description(
        'Initial holiday pay balance. A percentage — usually 8% — of gross earnings since their last work anniversary.',
      ),
      v.metadata({ examples: [10.5] }),
    ),
    annualLeaveOpeningBalance: v.pipe(
      v.number(),
      v.description(
        'Initial annual leave balance. The balance at their last anniversary, less any leave taken since then and excluding accrued annual leave.',
      ),
      v.metadata({ examples: [25.89] }),
    ),
    negativeAnnualLeaveBalancePaidAmount: v.pipe(
      v.number(),
      v.description('The dollar value of annual leave opening balance if negative.'),
      v.metadata({ examples: [10] }),
    ),
    SickLeaveToAccrueAnnually: v.pipe(
      v.number(),
      v.description(
        'Number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
      ),
      v.metadata({ examples: [100.5] }),
    ),
    SickLeaveMaximumToAccrue: v.pipe(
      v.number(),
      v.description(
        'Maximum number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
      ),
      v.metadata({ examples: [200.5] }),
    ),
    sickLeaveOpeningBalance: v.pipe(
      v.number(),
      v.description(
        "Initial sick leave balance. This will be positive unless they've taken sick leave in advance",
      ),
      v.metadata({ examples: [10.5] }),
    ),
    SickLeaveScheduleOfAccrual: v.pipe(
      v.string(),
      v.description('Set Schedule of Accrual Type for Sick Leave'),
      v.metadata({ examples: ['OnAnniversaryDate'] }),
    ),
    SickLeaveAnniversaryDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'If Sick Leave Schedule of Accrual is "OnAnniversaryDate", this is the date when entitled to Sick Leave. When null the Employee\'s start date is used as the anniversary date',
      ),
      v.metadata({ examples: ['2020-01-19'] }),
    ),
    AnnualLeaveAnniversaryDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        "The first date the employee will accrue Annual Leave. When null the Employee's start date is used as the anniversary date",
      ),
      v.metadata({ examples: ['2020-01-19'] }),
    ),
  }),
)

export type EmployeeLeaveSetup = v.InferOutput<typeof EmployeeLeaveSetupSchema>

export const EmployeeLeaveSetupObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    leaveSetup: EmployeeLeaveSetupSchema,
  }),
)

export type EmployeeLeaveSetupObject = v.InferOutput<typeof EmployeeLeaveSetupObjectSchema>

export const EmployeeLeaveTypeObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    leaveType: EmployeeLeaveTypeSchema,
  }),
)

export type EmployeeLeaveTypeObject = v.InferOutput<typeof EmployeeLeaveTypeObjectSchema>

export const EarningsTemplateSchema = v.partial(
  v.object({
    payTemplateEarningID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for the earnings template'),
    ),
    ratePerUnit: v.pipe(v.number(), v.description('The rate per unit')),
    numberOfUnits: v.pipe(v.number(), v.description('The rate per unit')),
    fixedAmount: v.pipe(v.number(), v.description('The fixed amount per period')),
    earningsRateID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The corresponding earnings rate identifier'),
    ),
    name: v.pipe(v.string(), v.description('The read-only name of the Earning Template.')),
  }),
)

export type EarningsTemplate = v.InferOutput<typeof EarningsTemplateSchema>

export const EarningsTemplatesSchema = v.array(EarningsTemplateSchema)

export type EarningsTemplates = v.InferOutput<typeof EarningsTemplatesSchema>

export const EmployeePayTemplateSchema = v.object({
  employeeID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the employee'),
    ),
  ),
  earningTemplates: EarningsTemplatesSchema,
})

export type EmployeePayTemplate = v.InferOutput<typeof EmployeePayTemplateSchema>

export const EmployeePayTemplateObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    payTemplate: EmployeePayTemplateSchema,
  }),
)

export type EmployeePayTemplateObject = v.InferOutput<typeof EmployeePayTemplateObjectSchema>

export const EmployeePayTemplatesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    payTemplate: EmployeePayTemplateSchema,
  }),
)

export type EmployeePayTemplates = v.InferOutput<typeof EmployeePayTemplatesSchema>

export const EmployeeEarningsTemplatesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    earningTemplates: v.array(EarningsTemplateSchema),
  }),
)

export type EmployeeEarningsTemplates = v.InferOutput<typeof EmployeeEarningsTemplatesSchema>

export const EarningsTemplateObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    earningTemplate: EarningsTemplateSchema,
  }),
)

export type EarningsTemplateObject = v.InferOutput<typeof EarningsTemplateObjectSchema>

export const BenefitSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for superannuation'),
    ),
  ),
  name: v.pipe(v.string(), v.description('Name of the superannuations')),
  category: v.pipe(
    v.picklist(['KiwiSaver', 'ComplyingFund', 'Other']),
    v.description('Superannuations Category type'),
  ),
  liabilityAccountId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Xero identifier for Liability Account'),
  ),
  expenseAccountId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Xero identifier for Expense Account'),
  ),
  calculationTypeNZ: v.optional(
    v.pipe(
      v.picklist(['FixedAmount', 'PercentageOfTaxableEarnings']),
      v.description(
        'Calculation Type of the superannuation either FixedAmount or PercentageOfTaxableEarnings',
      ),
    ),
  ),
  standardAmount: v.optional(
    v.pipe(v.number(), v.description('Standard amount of the superannuation')),
  ),
  percentage: v.optional(
    v.pipe(v.number(), v.description('Percentage of Taxable Earnings of the superannuation')),
  ),
  companyMax: v.optional(
    v.pipe(v.number(), v.description('Company Maximum amount of the superannuation')),
  ),
  currentRecord: v.optional(
    v.pipe(v.boolean(), v.description('Identifier of a record is active or not.')),
  ),
})

export type Benefit = v.InferOutput<typeof BenefitSchema>

export const SuperannuationsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    benefits: v.array(BenefitSchema),
  }),
)

export type Superannuations = v.InferOutput<typeof SuperannuationsSchema>

export const SuperannuationObjectSchema = v.partial(
  v.object({ pagination: PaginationSchema, problem: ProblemSchema, benefit: BenefitSchema }),
)

export type SuperannuationObject = v.InferOutput<typeof SuperannuationObjectSchema>

export const DeductionSchema = v.object({
  deductionId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for Deduction'),
    ),
  ),
  deductionName: v.pipe(v.string(), v.description('Name of the deduction')),
  deductionCategory: v.pipe(
    v.picklist(['PayrollGiving', 'KiwiSaverVoluntaryContributions', 'Superannuation', 'NzOther']),
    v.description('Deduction Category type'),
  ),
  liabilityAccountId: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Xero identifier for Liability Account'),
  ),
  currentRecord: v.optional(
    v.pipe(v.boolean(), v.description('Identifier of a record is active or not.')),
  ),
  standardAmount: v.optional(
    v.pipe(v.number(), v.description('Standard amount of the deduction.')),
  ),
})

export type Deduction = v.InferOutput<typeof DeductionSchema>

export const DeductionsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    deductions: v.array(DeductionSchema),
  }),
)

export type Deductions = v.InferOutput<typeof DeductionsSchema>

export const DeductionObjectSchema = v.partial(
  v.object({ pagination: PaginationSchema, problem: ProblemSchema, deduction: DeductionSchema }),
)

export type DeductionObject = v.InferOutput<typeof DeductionObjectSchema>

export const StatutoryDeductionCategorySchema = v.pipe(
  v.picklist([
    'PriorityOrder',
    'NonPriorityOrder',
    'TableBased',
    'ChildSupport',
    'CourtFines',
    'InlandRevenueArrears',
    'MsdRepayments',
    'StudentLoan',
    'AdditionalStudentLoan',
    'VoluntaryStudentLoan',
    'KiwiSaver',
  ]),
  v.description('Statutory Deduction Category'),
)

export type StatutoryDeductionCategory = v.InferOutput<typeof StatutoryDeductionCategorySchema>

export const StatutoryDeductionSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for earnings order'),
    ),
    name: v.pipe(v.string(), v.description('Name of the earnings order')),
    statutoryDeductionCategory: StatutoryDeductionCategorySchema,
    liabilityAccountId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for Liability Account'),
    ),
    currentRecord: v.pipe(v.boolean(), v.description('Identifier of a record is active or not.')),
  }),
)

export type StatutoryDeduction = v.InferOutput<typeof StatutoryDeductionSchema>

export const StatutoryDeductionsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    statutoryDeductions: v.array(StatutoryDeductionSchema),
  }),
)

export type StatutoryDeductions = v.InferOutput<typeof StatutoryDeductionsSchema>

export const StatutoryDeductionObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    statutoryDeduction: StatutoryDeductionSchema,
  }),
)

export type StatutoryDeductionObject = v.InferOutput<typeof StatutoryDeductionObjectSchema>

export const EarningsOrderSchema = v.object({
  id: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for an earning rate'),
    ),
  ),
  name: v.pipe(v.string(), v.description('Name of the earning order')),
  statutoryDeductionCategory: v.optional(StatutoryDeductionCategorySchema),
  liabilityAccountId: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for Liability Account'),
    ),
  ),
  currentRecord: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Identifier of a record is active or not.'),
  ),
})

export type EarningsOrder = v.InferOutput<typeof EarningsOrderSchema>

export const EarningsOrdersSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    statutoryDeductions: v.array(EarningsOrderSchema),
  }),
)

export type EarningsOrders = v.InferOutput<typeof EarningsOrdersSchema>

export const EarningsOrderObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    statutoryDeduction: EarningsOrderSchema,
  }),
)

export type EarningsOrderObject = v.InferOutput<typeof EarningsOrderObjectSchema>

export const EarningsRateSchema = v.object({
  earningsRateID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for an earning rate'),
    ),
  ),
  name: v.pipe(v.string(), v.description('Name of the earning rate')),
  earningsType: v.pipe(
    v.picklist([
      'Allowance',
      'Backpay',
      'Bonus',
      'Commission',
      'DiscretionaryPayments',
      'HolidayPay',
      'LumpSum',
      'OtherEarnings',
      'OtherGrossEarnings',
      'OvertimeEarnings',
      'RegularEarnings',
      'SalarySacrificeForKiwiSaver',
      'Tips(Direct)',
      'Tips(Non-Direct)',
      'WithholdingIncome',
    ]),
    v.description('Indicates how an employee will be paid when taking this type of earning'),
  ),
  rateType: v.pipe(
    v.picklist(['RatePerUnit', 'MultipleOfOrdinaryEarningsRate', 'FixedAmount']),
    v.description('Indicates the type of the earning rate'),
  ),
  typeOfUnits: v.pipe(v.string(), v.description('The type of units used to record earnings')),
  currentRecord: v.optional(
    v.pipe(v.boolean(), v.description('Indicates whether an earning type is active')),
  ),
  expenseAccountID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The account that will be used for the earnings rate'),
  ),
  ratePerUnit: v.optional(
    v.pipe(
      v.number(),
      v.description('Default rate per unit (optional). Only applicable if RateType is RatePerUnit'),
    ),
  ),
  multipleOfOrdinaryEarningsRate: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'This is the multiplier used to calculate the rate per unit, based on the employee’s ordinary earnings rate. For example, for time and a half enter 1.5. Only applicable if RateType is MultipleOfOrdinaryEarningsRate',
      ),
    ),
  ),
  fixedAmount: v.optional(
    v.pipe(
      v.number(),
      v.description('Optional Fixed Rate Amount. Applicable for FixedAmount Rate'),
    ),
  ),
})

export type EarningsRate = v.InferOutput<typeof EarningsRateSchema>

export const EarningsRatesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    earningsRates: v.array(EarningsRateSchema),
  }),
)

export type EarningsRates = v.InferOutput<typeof EarningsRatesSchema>

export const EarningsRateObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    earningsRate: EarningsRateSchema,
  }),
)

export type EarningsRateObject = v.InferOutput<typeof EarningsRateObjectSchema>

export const LeaveTypeSchema = v.object({
  leaveTypeID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for the leave type'),
    ),
  ),
  name: v.pipe(v.string(), v.description('Name of the leave type')),
  isPaidLeave: v.pipe(
    v.boolean(),
    v.description('Indicate that an employee will be paid when taking this type of leave'),
  ),
  showOnPayslip: v.pipe(
    v.boolean(),
    v.description(
      'Indicate that a balance for this leave type to be shown on the employee’s payslips',
    ),
  ),
  updatedDateUTC: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC timestamp of last update to the leave type note'),
    ),
  ),
  isActive: v.optional(
    v.pipe(v.boolean(), v.description('Shows whether the leave type is active or not')),
  ),
  typeOfUnits: v.optional(
    v.pipe(v.string(), v.description('The type of units to be paid for the leave type')),
  ),
  typeOfUnitsToAccrue: v.optional(
    v.pipe(v.string(), v.description('The type of units to be accrued for the leave type')),
  ),
})

export type LeaveType = v.InferOutput<typeof LeaveTypeSchema>

export const LeaveTypesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    leaveTypes: v.array(LeaveTypeSchema),
  }),
)

export type LeaveTypes = v.InferOutput<typeof LeaveTypesSchema>

export const LeaveTypeObjectSchema = v.partial(
  v.object({ pagination: PaginationSchema, problem: ProblemSchema, leaveType: LeaveTypeSchema }),
)

export type LeaveTypeObject = v.InferOutput<typeof LeaveTypeObjectSchema>

export const ReimbursementSchema = v.object({
  reimbursementID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for a reimbursement'),
    ),
  ),
  name: v.pipe(v.string(), v.description('Name of the reimbursement')),
  accountID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Xero unique identifier for the account used for the reimbursement'),
  ),
  currentRecord: v.optional(
    v.pipe(v.boolean(), v.description('Indicates that whether the reimbursement is active')),
  ),
  reimbursementCategory: v.optional(
    v.pipe(
      v.picklist(['GST', 'NoGST', 'GSTInclusive']),
      v.description('See Reimbursement Categories'),
    ),
  ),
  calculationType: v.optional(
    v.pipe(
      v.picklist(['Unknown', 'FixedAmount', 'RatePerUnit']),
      v.description('See Calculation Types'),
    ),
  ),
  standardAmount: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional Fixed Rate Amount. Applicable when calculation type is Fixed Amount'),
    ),
  ),
  standardTypeOfUnits: v.optional(
    v.pipe(
      v.picklist(['Hours', 'km']),
      v.description('Optional Type Of Units. Applicable when calculation type is Rate Per Unit'),
    ),
  ),
  standardRatePerUnit: v.optional(
    v.pipe(
      v.number(),
      v.description('Optional Rate Per Unit. Applicable when calculation type is Rate Per Unit'),
    ),
  ),
})

export type Reimbursement = v.InferOutput<typeof ReimbursementSchema>

export const ReimbursementsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    reimbursements: v.array(ReimbursementSchema),
  }),
)

export type Reimbursements = v.InferOutput<typeof ReimbursementsSchema>

export const ReimbursementObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    reimbursement: ReimbursementSchema,
  }),
)

export type ReimbursementObject = v.InferOutput<typeof ReimbursementObjectSchema>

export const TimesheetLineSchema = v.object({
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
})

export type TimesheetLine = v.InferOutput<typeof TimesheetLineSchema>

export const TimesheetLinesSchema = v.array(TimesheetLineSchema)

export type TimesheetLines = v.InferOutput<typeof TimesheetLinesSchema>

export const TimesheetSchema = v.object({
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
      v.picklist(['Draft', 'Approved', 'Completed', 'Requested']),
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
})

export type Timesheet = v.InferOutput<typeof TimesheetSchema>

export const TimesheetsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    timesheets: v.array(TimesheetSchema),
  }),
)

export type Timesheets = v.InferOutput<typeof TimesheetsSchema>

export const TimesheetObjectSchema = v.partial(
  v.object({ pagination: PaginationSchema, problem: ProblemSchema, timesheet: TimesheetSchema }),
)

export type TimesheetObject = v.InferOutput<typeof TimesheetObjectSchema>

export const TimesheetLineObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    timesheetLine: TimesheetLineSchema,
  }),
)

export type TimesheetLineObject = v.InferOutput<typeof TimesheetLineObjectSchema>

export const CalendarTypeSchema = v.pipe(
  v.picklist([
    'Weekly',
    'Fortnightly',
    'FourWeekly',
    'Monthly',
    'Annual',
    'Quarterly',
    'TwiceMonthly',
  ]),
  v.description('Calendar type of the pay run'),
)

export type CalendarType = v.InferOutput<typeof CalendarTypeSchema>

export const PayRunCalendarSchema = v.object({
  payrollCalendarID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for the payroll calendar'),
    ),
  ),
  name: v.pipe(v.string(), v.description('Name of the calendar')),
  calendarType: CalendarTypeSchema,
  periodStartDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Period start date of the calendar'),
  ),
  periodEndDate: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Period end date of the calendar'),
    ),
  ),
  paymentDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Payment date of the calendar'),
  ),
  updatedDateUTC: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UTC timestamp of the last update to the pay run calendar'),
    ),
  ),
})

export type PayRunCalendar = v.InferOutput<typeof PayRunCalendarSchema>

export const PayRunCalendarsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    payRunCalendars: v.array(PayRunCalendarSchema),
  }),
)

export type PayRunCalendars = v.InferOutput<typeof PayRunCalendarsSchema>

export const PayRunCalendarObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    payRunCalendar: PayRunCalendarSchema,
  }),
)

export type PayRunCalendarObject = v.InferOutput<typeof PayRunCalendarObjectSchema>

export const BankAccountSchema = v.object({
  accountName: v.pipe(v.string(), v.description('Bank account name (max length = 32)')),
  accountNumber: v.pipe(
    v.string(),
    v.description('Bank account number (digits only; max length = 8)'),
  ),
  sortCode: v.pipe(v.string(), v.description('Bank account sort code (6 digits)')),
  particulars: v.optional(
    v.pipe(v.string(), v.description('Particulars that appear on the statement.')),
  ),
  code: v.optional(
    v.pipe(v.string(), v.description('Code of a transaction that appear on the statement.')),
  ),
  dollarAmount: v.optional(v.pipe(v.number(), v.description('Dollar amount of a transaction.'))),
  reference: v.optional(
    v.pipe(
      v.string(),
      v.description('Statement Text/reference for a transaction that appear on the statement.'),
    ),
  ),
  calculationType: v.optional(
    v.pipe(
      v.picklist(['FixedAmount', 'Balance']),
      v.description("Calculation type for the transaction can be 'Fixed Amount' or 'Balance'"),
    ),
  ),
})

export type BankAccount = v.InferOutput<typeof BankAccountSchema>

export const PaymentMethodSchema = v.partial(
  v.object({
    paymentMethod: v.pipe(
      v.picklist(['Cheque', 'Electronically', 'Manual']),
      v.description('The payment method code'),
    ),
    bankAccounts: v.array(BankAccountSchema),
  }),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const PaymentMethodObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    paymentMethod: PaymentMethodSchema,
  }),
)

export type PaymentMethodObject = v.InferOutput<typeof PaymentMethodObjectSchema>

export const SalaryAndWageSchema = v.object({
  salaryAndWagesID: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for a salary and wages record'),
    ),
  ),
  earningsRateID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Xero unique identifier for an earnings rate'),
  ),
  numberOfUnitsPerWeek: v.pipe(
    v.number(),
    v.description('The Number of Units per week for the corresponding salary and wages'),
  ),
  ratePerUnit: v.optional(
    v.pipe(
      v.number(),
      v.description('The rate of each unit for the corresponding salary and wages'),
    ),
  ),
  numberOfUnitsPerDay: v.pipe(
    v.number(),
    v.description('The Number of Units per day for the corresponding salary and wages'),
  ),
  daysPerWeek: v.optional(v.pipe(v.number(), v.description('The days per week for the salary.'))),
  effectiveFrom: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The effective date of the corresponding salary and wages'),
  ),
  annualSalary: v.pipe(v.number(), v.description('The annual salary')),
  status: v.pipe(
    v.picklist(['Active', 'Pending', 'History']),
    v.description('The current status of the corresponding salary and wages'),
  ),
  paymentType: v.pipe(
    v.picklist(['Salary', 'Hourly']),
    v.description('The type of the payment of the corresponding salary and wages'),
  ),
  workPatternType: v.optional(
    v.pipe(
      v.picklist(['DaysAndHours', 'RegularWeek']),
      v.description('The type of the Working Pattern of the corresponding salary and wages'),
    ),
  ),
})

export type SalaryAndWage = v.InferOutput<typeof SalaryAndWageSchema>

export const SalaryAndWagesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    salaryAndWages: v.array(SalaryAndWageSchema),
  }),
)

export type SalaryAndWages = v.InferOutput<typeof SalaryAndWagesSchema>

export const SalaryAndWageObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    salaryAndWages: SalaryAndWageSchema,
  }),
)

export type SalaryAndWageObject = v.InferOutput<typeof SalaryAndWageObjectSchema>

export const EarningsLineSchema = v.partial(
  v.object({
    earningsLineID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payroll earnings line'),
    ),
    earningsRateID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payroll earnings rate'),
    ),
    displayName: v.pipe(v.string(), v.description('name of earnings rate for display in UI')),
    ratePerUnit: v.pipe(v.number(), v.description('Rate per unit for earnings line')),
    numberOfUnits: v.pipe(v.number(), v.description('Earnings number of units')),
    fixedAmount: v.pipe(
      v.number(),
      v.description('Earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed'),
    ),
    amount: v.pipe(v.number(), v.description('The amount of the earnings line.')),
    isLinkedToTimesheet: v.pipe(
      v.boolean(),
      v.description(
        'Identifies if the earnings is taken from the timesheet. False for earnings line',
      ),
    ),
    isAverageDailyPayRate: v.pipe(
      v.boolean(),
      v.description('Identifies if the earnings is using an average daily pay rate'),
    ),
    isSystemGenerated: v.pipe(
      v.boolean(),
      v.description('Flag to identify whether the earnings line is system generated or not.'),
    ),
  }),
)

export type EarningsLine = v.InferOutput<typeof EarningsLineSchema>

export const EarningsLinesSchema = v.array(EarningsLineSchema)

export type EarningsLines = v.InferOutput<typeof EarningsLinesSchema>

export const LeaveEarningsLineSchema = v.partial(
  v.object({
    earningsLineID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payroll earnings line'),
    ),
    earningsRateID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payroll leave earnings rate'),
    ),
    displayName: v.pipe(v.string(), v.description('name of earnings rate for display in UI')),
    ratePerUnit: v.pipe(v.number(), v.description('Rate per unit for leave earnings line')),
    numberOfUnits: v.pipe(v.number(), v.description('Leave earnings number of units')),
    fixedAmount: v.pipe(
      v.number(),
      v.description(
        'Leave earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
      ),
    ),
    amount: v.pipe(v.number(), v.description('The amount of the earnings line.')),
    isLinkedToTimesheet: v.pipe(
      v.boolean(),
      v.description(
        'Identifies if the leave earnings is taken from the timesheet. False for leave earnings line',
      ),
    ),
    isAverageDailyPayRate: v.pipe(
      v.boolean(),
      v.description('Identifies if the earnings is using an average daily pay rate'),
    ),
    isSystemGenerated: v.pipe(
      v.boolean(),
      v.description('Flag to identify whether the earnings line is system generated or not.'),
    ),
  }),
)

export type LeaveEarningsLine = v.InferOutput<typeof LeaveEarningsLineSchema>

export const LeaveEarningsLinesSchema = v.array(LeaveEarningsLineSchema)

export type LeaveEarningsLines = v.InferOutput<typeof LeaveEarningsLinesSchema>

export const TimesheetEarningsLineSchema = v.partial(
  v.object({
    earningsLineID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payroll earnings line'),
    ),
    earningsRateID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payroll leave earnings rate'),
    ),
    displayName: v.pipe(v.string(), v.description('name of earnings rate for display in UI')),
    ratePerUnit: v.pipe(v.number(), v.description('Rate per unit for leave earnings line')),
    numberOfUnits: v.pipe(v.number(), v.description('Leave earnings number of units')),
    fixedAmount: v.pipe(
      v.number(),
      v.description(
        'Leave earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
      ),
    ),
    amount: v.pipe(v.number(), v.description('The amount of the earnings line.')),
    isLinkedToTimesheet: v.pipe(
      v.boolean(),
      v.description(
        'Identifies if the leave earnings is taken from the timesheet. False for leave earnings line',
      ),
    ),
    isAverageDailyPayRate: v.pipe(
      v.boolean(),
      v.description('Identifies if the earnings is using an average daily pay rate'),
    ),
    isSystemGenerated: v.pipe(
      v.boolean(),
      v.description('Flag to identify whether the earnings line is system generated or not.'),
    ),
  }),
)

export type TimesheetEarningsLine = v.InferOutput<typeof TimesheetEarningsLineSchema>

export const TimesheetEarningsLinesSchema = v.array(TimesheetEarningsLineSchema)

export type TimesheetEarningsLines = v.InferOutput<typeof TimesheetEarningsLinesSchema>

export const DeductionLineSchema = v.partial(
  v.object({
    deductionTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payroll deduction'),
    ),
    displayName: v.pipe(v.string(), v.description('name of earnings rate for display in UI')),
    amount: v.pipe(v.number(), v.description('The amount of the deduction line')),
    subjectToTax: v.pipe(
      v.boolean(),
      v.description('Identifies if the deduction is subject to tax'),
    ),
    percentage: v.pipe(v.number(), v.description('Deduction rate percentage')),
  }),
)

export type DeductionLine = v.InferOutput<typeof DeductionLineSchema>

export const DeductionLinesSchema = v.array(DeductionLineSchema)

export type DeductionLines = v.InferOutput<typeof DeductionLinesSchema>

export const ReimbursementLineSchema = v.partial(
  v.object({
    reimbursementTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payroll reimbursement'),
    ),
    description: v.pipe(v.string(), v.description('Reimbursement line description')),
    amount: v.pipe(v.number(), v.description('Reimbursement amount')),
    ratePerUnit: v.pipe(v.number(), v.description('Rate per unit for leave earnings line')),
    numberOfUnits: v.pipe(v.number(), v.description('Leave earnings number of units')),
  }),
)

export type ReimbursementLine = v.InferOutput<typeof ReimbursementLineSchema>

export const ReimbursementLinesSchema = v.array(ReimbursementLineSchema)

export type ReimbursementLines = v.InferOutput<typeof ReimbursementLinesSchema>

export const LeaveAccrualLineSchema = v.partial(
  v.object({
    leaveTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for the Leave type'),
    ),
    numberOfUnits: v.pipe(v.number(), v.description('Leave accrual number of units')),
  }),
)

export type LeaveAccrualLine = v.InferOutput<typeof LeaveAccrualLineSchema>

export const LeaveAccrualLinesSchema = v.array(LeaveAccrualLineSchema)

export type LeaveAccrualLines = v.InferOutput<typeof LeaveAccrualLinesSchema>

export const SuperannuationLineSchema = v.partial(
  v.object({
    superannuationTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payroll superannuation type'),
    ),
    displayName: v.pipe(v.string(), v.description('Benefit display name')),
    amount: v.pipe(v.number(), v.description('The amount of the superannuation line')),
    fixedAmount: v.pipe(v.number(), v.description('Superannuation fixed amount')),
    percentage: v.pipe(v.number(), v.description('Superannuation rate percentage')),
    manualAdjustment: v.pipe(v.boolean(), v.description('manual adjustment made')),
  }),
)

export type SuperannuationLine = v.InferOutput<typeof SuperannuationLineSchema>

export const SuperannuationLinesSchema = v.array(SuperannuationLineSchema)

export type SuperannuationLines = v.InferOutput<typeof SuperannuationLinesSchema>

export const PaymentLineSchema = v.partial(
  v.object({
    paymentLineID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payroll payment line'),
    ),
    amount: v.pipe(v.number(), v.description('The amount of the payment line')),
    accountNumber: v.pipe(v.string(), v.description('The account number')),
    sortCode: v.pipe(v.string(), v.description('The account sort code')),
    accountName: v.pipe(v.string(), v.description('The account name')),
  }),
)

export type PaymentLine = v.InferOutput<typeof PaymentLineSchema>

export const PaymentLinesSchema = v.array(PaymentLineSchema)

export type PaymentLines = v.InferOutput<typeof PaymentLinesSchema>

export const TaxLineSchema = v.partial(
  v.object({
    taxLineID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payroll tax line'),
    ),
    description: v.pipe(v.string(), v.description('Tax line description')),
    amount: v.pipe(v.number(), v.description('The amount of the tax line')),
    globalTaxTypeID: v.pipe(v.string(), v.description('Tax type ID')),
    manualAdjustment: v.pipe(
      v.boolean(),
      v.description('Identifies if the tax line is a manual adjustment'),
    ),
  }),
)

export type TaxLine = v.InferOutput<typeof TaxLineSchema>

export const TaxLinesSchema = v.array(TaxLineSchema)

export type TaxLines = v.InferOutput<typeof TaxLinesSchema>

export const StatutoryDeductionLineSchema = v.partial(
  v.object({
    statutoryDeductionTypeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero identifier for payroll statutory deduction type'),
    ),
    amount: v.pipe(v.number(), v.description('The amount of the statutory deduction line')),
    fixedAmount: v.pipe(v.number(), v.description('Fixed Amount')),
    manualAdjustment: v.pipe(
      v.boolean(),
      v.description('Identifies if the tax line is a manual adjustment'),
    ),
  }),
)

export type StatutoryDeductionLine = v.InferOutput<typeof StatutoryDeductionLineSchema>

export const StatutoryDeductionLinesSchema = v.array(StatutoryDeductionLineSchema)

export type StatutoryDeductionLines = v.InferOutput<typeof StatutoryDeductionLinesSchema>

export const TaxSettingsSchema = v.partial(
  v.object({
    periodUnits: v.pipe(v.number(), v.description('The number of units for the period type')),
    periodType: v.pipe(
      v.picklist(['weeks', 'months']),
      v.description('The type of period ("weeks" or "months")'),
      v.metadata({ examples: ['weeks'] }),
    ),
    taxCode: TaxCodeSchema,
    specialTaxRate: v.pipe(v.string(), v.description('Tax rate for STC and WT')),
    lumpSumTaxCode: v.pipe(v.string(), v.description('Tax code for a lump sum amount')),
    lumpSumAmount: v.pipe(v.string(), v.description('The total of the lump sum amount')),
  }),
)

export type TaxSettings = v.InferOutput<typeof TaxSettingsSchema>

export const GrossEarningsHistorySchema = v.partial(
  v.object({
    daysPaid: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of days the employee worked in the pay period (0 - 365)'),
    ),
    unpaidWeeks: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("Number of full weeks the employee didn't work in the pay period (0 - 52)"),
    ),
  }),
)

export type GrossEarningsHistory = v.InferOutput<typeof GrossEarningsHistorySchema>

export const PaySlipSchema = v.partial(
  v.object({
    paySlipID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for a PaySlip'),
    ),
    employeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for payroll employee'),
    ),
    payRunID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for the associated payrun'),
    ),
    lastEdited: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('The date payslip was last updated'),
    ),
    firstName: v.pipe(v.string(), v.description('Employee first name')),
    lastName: v.pipe(v.string(), v.description('Employee last name')),
    totalEarnings: v.pipe(
      v.number(),
      v.description('Total earnings before any deductions. Same as gross earnings for NZ.'),
    ),
    grossEarnings: v.pipe(
      v.number(),
      v.description('Total earnings before any deductions. Same as total earnings for NZ.'),
    ),
    totalPay: v.pipe(v.number(), v.description('The employee net pay')),
    totalEmployerTaxes: v.pipe(v.number(), v.description("The employer's tax obligation")),
    totalEmployeeTaxes: v.pipe(
      v.number(),
      v.description("The part of an employee's earnings that is deducted for tax purposes"),
    ),
    totalDeductions: v.pipe(
      v.number(),
      v.description("Total amount subtracted from an employee's earnings to reach total pay"),
    ),
    totalReimbursements: v.pipe(
      v.number(),
      v.description(
        'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
      ),
    ),
    totalStatutoryDeductions: v.pipe(
      v.number(),
      v.description("Total amounts required by law to subtract from the employee's earnings"),
    ),
    totalSuperannuation: v.pipe(
      v.number(),
      v.description(
        'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
      ),
    ),
    bacsHash: v.pipe(v.string(), v.description('BACS Service User Number')),
    paymentMethod: v.pipe(
      v.picklist(['Cheque', 'Electronically', 'Manual']),
      v.description('The payment method code'),
    ),
    earningsLines: EarningsLinesSchema,
    leaveEarningsLines: LeaveEarningsLinesSchema,
    timesheetEarningsLines: TimesheetEarningsLinesSchema,
    deductionLines: DeductionLinesSchema,
    reimbursementLines: ReimbursementLinesSchema,
    leaveAccrualLines: LeaveAccrualLinesSchema,
    superannuationLines: SuperannuationLinesSchema,
    paymentLines: PaymentLinesSchema,
    employeeTaxLines: TaxLinesSchema,
    employerTaxLines: TaxLinesSchema,
    statutoryDeductionLines: StatutoryDeductionLinesSchema,
    taxSettings: TaxSettingsSchema,
    grossEarningsHistory: GrossEarningsHistorySchema,
  }),
)

export type PaySlip = v.InferOutput<typeof PaySlipSchema>

export const PayRunSchema = v.partial(
  v.object({
    payRunID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for the pay run'),
    ),
    payrollCalendarID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Xero unique identifier for the payroll calendar'),
    ),
    periodStartDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Period start date of the payroll calendar'),
    ),
    periodEndDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Period end date of the payroll calendar'),
    ),
    paymentDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Payment date of the pay run'),
    ),
    totalCost: v.pipe(v.number(), v.description('Total cost of the pay run')),
    totalPay: v.pipe(v.number(), v.description('Total pay of the pay run')),
    payRunStatus: v.pipe(v.picklist(['Draft', 'Posted']), v.description('Pay run status')),
    payRunType: v.pipe(
      v.picklist(['Scheduled', 'Unscheduled', 'EarlierYearUpdate']),
      v.description('Pay run type'),
    ),
    calendarType: CalendarTypeSchema,
    postedDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Posted date time of the pay run'),
    ),
    paySlips: v.array(PaySlipSchema),
  }),
)

export type PayRun = v.InferOutput<typeof PayRunSchema>

export const PayRunsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    payRuns: v.array(PayRunSchema),
  }),
)

export type PayRuns = v.InferOutput<typeof PayRunsSchema>

export const PayRunObjectSchema = v.partial(
  v.object({ pagination: PaginationSchema, problem: ProblemSchema, payRun: PayRunSchema }),
)

export type PayRunObject = v.InferOutput<typeof PayRunObjectSchema>

export const PaySlipObjectSchema = v.partial(
  v.object({ pagination: PaginationSchema, problem: ProblemSchema, paySlip: PaySlipSchema }),
)

export type PaySlipObject = v.InferOutput<typeof PaySlipObjectSchema>

export const PaySlipsSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    paySlips: v.array(PaySlipSchema),
  }),
)

export type PaySlips = v.InferOutput<typeof PaySlipsSchema>

export const AccountSchema = v.partial(
  v.object({
    accountID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for Settings.'),
    ),
    type: v.pipe(
      v.picklist(['PAYELIABILITY', 'WAGESPAYABLE', 'WAGESEXPENSE', 'BANK']),
      v.description('The assigned AccountType'),
    ),
    code: v.pipe(v.string(), v.description('A unique 3 digit number for each Account')),
    name: v.pipe(v.string(), v.description('Name of the Account.')),
  }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountsSchema = v.partial(v.object({ accounts: v.array(AccountSchema) }))

export type Accounts = v.InferOutput<typeof AccountsSchema>

export const SettingsSchema = v.partial(
  v.object({ pagination: PaginationSchema, problem: ProblemSchema, settings: AccountsSchema }),
)

export type Settings = v.InferOutput<typeof SettingsSchema>

export const BankAccountsSchema = v.array(BankAccountSchema)

export type BankAccounts = v.InferOutput<typeof BankAccountsSchema>

export const TrackingCategorySchema = v.partial(
  v.object({
    employeeGroupsTrackingCategoryID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for Employee groups tracking category.'),
    ),
    timesheetTrackingCategoryID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The Xero identifier for Timesheet tracking category.'),
    ),
  }),
)

export type TrackingCategory = v.InferOutput<typeof TrackingCategorySchema>

export const TrackingCategoriesSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    trackingCategories: TrackingCategorySchema,
  }),
)

export type TrackingCategories = v.InferOutput<typeof TrackingCategoriesSchema>

export const WorkingWeekSchema = v.object({
  monday: v.pipe(v.number(), v.description('The number of hours worked on a Monday')),
  tuesday: v.pipe(v.number(), v.description('The number of hours worked on a Tuesday')),
  wednesday: v.pipe(v.number(), v.description('The number of hours worked on a Wednesday')),
  thursday: v.pipe(v.number(), v.description('The number of hours worked on a Thursday')),
  friday: v.pipe(v.number(), v.description('The number of hours worked on a Friday')),
  saturday: v.pipe(v.number(), v.description('The number of hours worked on a Saturday')),
  sunday: v.pipe(v.number(), v.description('The number of hours worked on a Sunday')),
})

export type WorkingWeek = v.InferOutput<typeof WorkingWeekSchema>

export const WorkingWeeksSchema = v.array(WorkingWeekSchema)

export type WorkingWeeks = v.InferOutput<typeof WorkingWeeksSchema>

export const EmployeeWorkingPatternSchema = v.object({
  payeeWorkingPatternID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The Xero identifier for for Employee working pattern'),
  ),
  effectiveFrom: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The effective date of the corresponding salary and wages'),
  ),
})

export type EmployeeWorkingPattern = v.InferOutput<typeof EmployeeWorkingPatternSchema>

export const EmployeeWorkingPatternsSchema = v.array(EmployeeWorkingPatternSchema)

export type EmployeeWorkingPatterns = v.InferOutput<typeof EmployeeWorkingPatternsSchema>

export const EmployeeWorkingPatternsObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    payeeWorkingPatterns: EmployeeWorkingPatternsSchema,
  }),
)

export type EmployeeWorkingPatternsObject = v.InferOutput<
  typeof EmployeeWorkingPatternsObjectSchema
>

export const EmployeeWorkingPatternWithWorkingWeeksSchema = v.object({
  payeeWorkingPatternID: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The Xero identifier for for Employee working pattern'),
  ),
  effectiveFrom: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The effective date of the corresponding salary and wages'),
  ),
  workingWeeks: v.optional(WorkingWeeksSchema),
})

export type EmployeeWorkingPatternWithWorkingWeeks = v.InferOutput<
  typeof EmployeeWorkingPatternWithWorkingWeeksSchema
>

export const EmployeeWorkingPatternWithWorkingWeeksRequestSchema = v.object({
  effectiveFrom: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('The effective date of the corresponding salary and wages'),
  ),
  workingWeeks: WorkingWeeksSchema,
})

export type EmployeeWorkingPatternWithWorkingWeeksRequest = v.InferOutput<
  typeof EmployeeWorkingPatternWithWorkingWeeksRequestSchema
>

export const EmployeeWorkingPatternWithWorkingWeeksObjectSchema = v.partial(
  v.object({
    pagination: PaginationSchema,
    problem: ProblemSchema,
    payeeWorkingPattern: EmployeeWorkingPatternWithWorkingWeeksSchema,
  }),
)

export type EmployeeWorkingPatternWithWorkingWeeksObject = v.InferOutput<
  typeof EmployeeWorkingPatternWithWorkingWeeksObjectSchema
>

export const RequiredHeaderParamsSchema = v.string()
export const IdempotencyKeyParamsSchema = v.string()

export const OAuth2SecurityScheme = {
  type: 'oauth2',
  description:
    'For more information visit https://developer.xero.com/documentation/oauth2/overview',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://login.xero.com/identity/connect/authorize',
      tokenUrl: 'https://identity.xero.com/connect/token',
      scopes: {
        'payroll.employees': 'Grant read-write access to payroll employees',
        'payroll.employees.read': 'Grant read-only access to payroll employees',
        'payroll.payruns': 'Grant read-write access to payroll payruns',
        'payroll.payruns.read': 'Grant read-only access to payroll payruns',
        'payroll.payslip': 'Grant read-write access to payroll payslips',
        'payroll.payslip.read': 'Grant read-only access to payroll payslips',
        'payroll.settings': 'Grant read-write access to payroll settings',
        'payroll.settings.read': 'Grant read-only access to payroll settings',
        'payroll.timesheets': 'Grant read-write access to payroll timesheets',
        'payroll.timesheets.read': 'Grant read-only access to payroll timesheets',
      },
    },
  },
}

export const getEmployeesHandler = defineHandler({
  query: v.partial(
    v.object({
      filter: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EmployeesSchema,
})

export const postEmployeesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EmployeeSchema,
  response: EmployeeObjectSchema,
})

export const getEmployeesEmployeeIDHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EmployeeObjectSchema,
})

export const putEmployeesEmployeeIDHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EmployeeSchema,
  response: EmployeeObjectSchema,
})

export const postEmployeesEmployeeIDEmploymentHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EmploymentSchema,
  response: EmploymentObjectSchema,
})

export const getEmployeesEmployeeIDTaxHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EmployeeTaxObjectSchema,
})

export const postEmployeesEmployeeIDTaxHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EmployeeTaxSchema,
  response: EmployeeTaxObjectSchema,
})

export const getEmployeesEmployeeIDOpeningBalancesHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EmployeeOpeningBalancesObjectSchema,
})

export const postEmployeesEmployeeIDOpeningBalancesHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EmployeeOpeningBalancesSchema,
  response: EmployeeOpeningBalancesObjectSchema,
})

export const getEmployeesEmployeeIDLeaveHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EmployeeLeavesSchema,
})

export const postEmployeesEmployeeIDLeaveHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EmployeeLeaveSchema,
  response: EmployeeLeaveObjectSchema,
})

export const putEmployeesEmployeeIDLeaveLeaveIDHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
    LeaveID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EmployeeLeaveSchema,
  response: EmployeeLeaveObjectSchema,
})

export const deleteEmployeesEmployeeIDLeaveLeaveIDHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
    LeaveID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EmployeeLeaveObjectSchema,
})

export const getEmployeesEmployeeIDLeaveBalancesHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EmployeeLeaveBalancesSchema,
})

export const getEmployeesEmployeeIDLeavePeriodsHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  query: v.partial(
    v.object({
      startDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      endDate: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: LeavePeriodsSchema,
})

export const postEmployeesEmployeeIDLeaveSetupHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EmployeeLeaveSetupSchema,
  response: EmployeeLeaveSetupObjectSchema,
})

export const getEmployeesEmployeeIDLeaveTypesHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EmployeeLeaveTypesSchema,
})

export const postEmployeesEmployeeIDLeaveTypesHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EmployeeLeaveTypeSchema,
  response: EmployeeLeaveTypeObjectSchema,
})

export const getEmployeesEmployeeIDPaymentMethodsHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PaymentMethodObjectSchema,
})

export const postEmployeesEmployeeIDPaymentMethodsHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: PaymentMethodSchema,
  response: PaymentMethodObjectSchema,
})

export const getEmployeesEmployeeIDPayTemplatesHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EmployeePayTemplatesSchema,
})

export const postEmployeesEmployeeIDPayTemplatesEarningsHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EarningsTemplateSchema,
  response: EarningsTemplateObjectSchema,
})

export const putEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
    PayTemplateEarningID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EarningsTemplateSchema,
  response: EarningsTemplateObjectSchema,
})

export const deleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDHandler =
  defineHandler({
    param: v.object({
      EmployeeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
      PayTemplateEarningID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
      ),
    }),
    header: v.object({ 'xero-tenant-id': v.string() }),
    response: EarningsTemplateObjectSchema,
  })

export const postEmployeesEmployeeIDPayTemplateEarningsHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EarningsTemplatesSchema,
  response: EmployeeEarningsTemplatesSchema,
})

export const getEmployeesEmployeeIDSalaryAndWagesHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: SalaryAndWagesSchema,
})

export const postEmployeesEmployeeIDSalaryAndWagesHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: SalaryAndWageSchema,
  response: SalaryAndWageObjectSchema,
})

export const getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
    SalaryAndWagesID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: SalaryAndWagesSchema,
})

export const putEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
    SalaryAndWagesID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: SalaryAndWageSchema,
  response: SalaryAndWageObjectSchema,
})

export const deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
    SalaryAndWagesID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: SalaryAndWageObjectSchema,
})

export const getEmployeesEmployeeIDWorkingPatternsHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EmployeeWorkingPatternsObjectSchema,
})

export const postEmployeesEmployeeIDWorkingPatternsHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EmployeeWorkingPatternWithWorkingWeeksRequestSchema,
  response: EmployeeWorkingPatternWithWorkingWeeksObjectSchema,
})

export const getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDHandler = defineHandler({
  param: v.object({
    EmployeeID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    ),
    EmployeeWorkingPatternID: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'] }),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EmployeeWorkingPatternWithWorkingWeeksObjectSchema,
})

export const deleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDHandler =
  defineHandler({
    param: v.object({
      EmployeeID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
      EmployeeWorkingPatternID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'] }),
      ),
    }),
    header: v.object({ 'xero-tenant-id': v.string() }),
    response: EmployeeLeaveObjectSchema,
  })

export const getDeductionsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: DeductionsSchema,
})

export const postDeductionsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: DeductionSchema,
  response: DeductionObjectSchema,
})

export const getDeductionsDeductionIdHandler = defineHandler({
  param: v.object({
    deductionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: DeductionObjectSchema,
})

export const getStatutoryDeductionsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: StatutoryDeductionsSchema,
})

export const getStatutoryDeductionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: StatutoryDeductionObjectSchema,
})

export const getSuperannuationsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: SuperannuationsSchema,
})

export const postSuperannuationsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: BenefitSchema,
  response: SuperannuationObjectSchema,
})

export const getSuperannuationsSuperannuationIDHandler = defineHandler({
  param: v.object({
    SuperannuationID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: SuperannuationObjectSchema,
})

export const getEarningsRatesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EarningsRatesSchema,
})

export const postEarningsRatesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: EarningsRateSchema,
  response: EarningsRateObjectSchema,
})

export const getEarningsRatesEarningsRateIDHandler = defineHandler({
  param: v.object({
    EarningsRateID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: EarningsRateObjectSchema,
})

export const getLeaveTypesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ActiveOnly: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: LeaveTypesSchema,
})

export const postLeaveTypesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: LeaveTypeSchema,
  response: LeaveTypeObjectSchema,
})

export const getLeaveTypesLeaveTypeIDHandler = defineHandler({
  param: v.object({
    LeaveTypeID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: LeaveTypeObjectSchema,
})

export const getReimbursementsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReimbursementsSchema,
})

export const postReimbursementsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: ReimbursementSchema,
  response: ReimbursementObjectSchema,
})

export const getReimbursementsReimbursementIDHandler = defineHandler({
  param: v.object({
    ReimbursementID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: ReimbursementObjectSchema,
})

export const getTimesheetsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filter: v.string(),
      status: v.string(),
      startDate: v.string(),
      endDate: v.string(),
      sort: v.string(),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TimesheetsSchema,
})

export const postTimesheetsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: TimesheetSchema,
  response: TimesheetObjectSchema,
})

export const getTimesheetsTimesheetIDHandler = defineHandler({
  param: v.object({
    TimesheetID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TimesheetObjectSchema,
})

export const deleteTimesheetsTimesheetIDHandler = defineHandler({
  param: v.object({
    TimesheetID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TimesheetLineSchema,
})

export const postTimesheetsTimesheetIDLinesHandler = defineHandler({
  param: v.object({
    TimesheetID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: TimesheetLineSchema,
  response: TimesheetLineObjectSchema,
})

export const postTimesheetsTimesheetIDApproveHandler = defineHandler({
  param: v.object({
    TimesheetID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: TimesheetObjectSchema,
})

export const postTimesheetsTimesheetIDRevertToDraftHandler = defineHandler({
  param: v.object({
    TimesheetID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  response: TimesheetObjectSchema,
})

export const putTimesheetsTimesheetIDLinesTimesheetLineIDHandler = defineHandler({
  param: v.object({
    TimesheetID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    TimesheetLineID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: TimesheetLineSchema,
  response: TimesheetLineObjectSchema,
})

export const deleteTimesheetsTimesheetIDLinesTimesheetLineIDHandler = defineHandler({
  param: v.object({
    TimesheetID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    TimesheetLineID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TimesheetLineSchema,
})

export const getPayRunCalendarsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PayRunCalendarsSchema,
})

export const postPayRunCalendarsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: PayRunCalendarSchema,
  response: PayRunCalendarObjectSchema,
})

export const getPayRunCalendarsPayrollCalendarIDHandler = defineHandler({
  param: v.object({
    PayrollCalendarID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PayRunCalendarObjectSchema,
})

export const getPayRunsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      status: v.picklist(['Draft', 'Posted']),
    }),
  ),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PayRunsSchema,
})

export const postPayRunsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: PayRunSchema,
  response: PayRunObjectSchema,
})

export const getPayRunsPayRunIDHandler = defineHandler({
  param: v.object({
    PayRunID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PayRunObjectSchema,
})

export const getPaySlipsHandler = defineHandler({
  query: v.object({
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    PayRunID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PaySlipsSchema,
})

export const getPaySlipsPaySlipIDHandler = defineHandler({
  param: v.object({
    PaySlipID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: PaySlipObjectSchema,
})

export const putPaySlipsPaySlipIDHandler = defineHandler({
  param: v.object({
    PaySlipID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
  json: PaySlipSchema,
  response: PaySlipObjectSchema,
})

export const getSettingsHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: SettingsSchema,
})

export const getSettingsTrackingCategoriesHandler = defineHandler({
  header: v.object({ 'xero-tenant-id': v.string() }),
  response: TrackingCategoriesSchema,
})
