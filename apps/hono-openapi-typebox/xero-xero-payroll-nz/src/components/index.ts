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

export const AddressSchema = Type.Object(
  {
    addressLine1: Type.String({
      description: 'Address line 1 for employee home address',
      examples: ['19 Taranaki Street'],
    }),
    addressLine2: Type.Optional(
      Type.String({ description: 'Address line 2 for employee home address', examples: ['Apt 4'] }),
    ),
    city: Type.String({
      description: 'Suburb for employee home address',
      examples: ['Wellington'],
    }),
    suburb: Type.Optional(
      Type.String({ description: 'Suburb for employee home address', examples: ['Te Aro'] }),
    ),
    postCode: Type.String({ description: 'PostCode for employee home address', examples: [6011] }),
    countryName: Type.Optional(
      Type.String({ description: 'Country of HomeAddress', examples: ['NEW ZEALAND'] }),
    ),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const EmployeeSchema = Type.Object(
  {
    employeeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero unique identifier for the employee',
        examples: ['d90457c4-f1be-4f2e-b4e3-f766390a7e30'],
      }),
    ),
    title: Type.Optional(Type.String({ description: 'Title of the employee', examples: ['Mrs'] })),
    firstName: Type.String({ description: 'First name of employee', examples: ['Karen'] }),
    lastName: Type.String({ description: 'Last name of employee', examples: ['Jones'] }),
    dateOfBirth: Type.String({
      format: 'date',
      description: 'Date of birth of the employee (YYYY-MM-DD)',
      examples: ['2019-01-02'],
    }),
    address: AddressSchema,
    email: Type.Optional(
      Type.String({
        description: 'The email address for the employee',
        examples: ['developer@me.com'],
      }),
    ),
    gender: Type.Optional(
      Type.Union([Type.Literal('M'), Type.Literal('F')], {
        description: 'The employee’s gender',
        examples: ['F'],
      }),
    ),
    phoneNumber: Type.Optional(
      Type.String({ description: 'Employee phone number', examples: ['415-555-1212'] }),
    ),
    startDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Employment start date of the employee at the time it was requested',
        examples: ['2020-01-19'],
      }),
    ),
    endDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Employment end date of the employee at the time it was requested',
        examples: ['2020-01-19'],
      }),
    ),
    payrollCalendarID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero unique identifier for the payroll calendar of the employee',
      }),
    ),
    updatedDateUTC: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC timestamp of last update to the employee',
      }),
    ),
    createdDateUTC: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC timestamp when the employee was created in Xero',
      }),
    ),
    jobTitle: Type.Optional(
      Type.String({ description: "Employee's job title", examples: ['General Manager'] }),
    ),
    engagementType: Type.Optional(
      Type.String({ description: 'Engagement type of the employee', examples: ['Permanent'] }),
    ),
    fixedTermEndDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'End date for an employee with a fixed-term engagement type',
        examples: ['2020-01-19'],
      }),
    ),
  },
  { ref: 'Employee' },
)

export type Employee = Static<typeof EmployeeSchema>

export const EmployeesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    employees: Type.Optional(Type.Array(EmployeeSchema)),
  },
  { ref: 'Employees' },
)

export type Employees = Static<typeof EmployeesSchema>

export const EmployeeObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    employee: Type.Optional(EmployeeSchema),
    problem: Type.Optional(ProblemSchema),
  },
  { ref: 'EmployeeObject' },
)

export type EmployeeObject = Static<typeof EmployeeObjectSchema>

export const EmploymentSchema = Type.Object(
  {
    payrollCalendarID: Type.String({
      format: 'uuid',
      description: 'Xero unique identifier for the payroll calendar of the employee',
    }),
    payRunCalendarID: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Xero unique identifier for the payrun calendar for the employee (Deprecated in version 1.1.6)',
      }),
    ),
    startDate: Type.String({
      format: 'date',
      description: 'Start date of the employment (YYYY-MM-DD)',
    }),
    engagementType: Type.String({
      description: 'Engagement type of the employee',
      examples: ['Permanent'],
    }),
    fixedTermEndDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'End date for an employee with a fixed-term engagement type',
        examples: ['2020-01-19'],
      }),
    ),
  },
  { ref: 'Employment' },
)

export type Employment = Static<typeof EmploymentSchema>

export const EmploymentObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    employment: Type.Optional(EmploymentSchema),
  },
  { ref: 'EmploymentObject' },
)

export type EmploymentObject = Static<typeof EmploymentObjectSchema>

export const TaxCodeSchema = Type.Union(
  [
    Type.Literal('ND'),
    Type.Literal('M'),
    Type.Literal('ME'),
    Type.Literal('MSL'),
    Type.Literal('MESL'),
    Type.Literal('SB'),
    Type.Literal('S'),
    Type.Literal('SH'),
    Type.Literal('ST'),
    Type.Literal('SBSL'),
    Type.Literal('SSL'),
    Type.Literal('SHSL'),
    Type.Literal('STSL'),
    Type.Literal('WT'),
    Type.Literal('CAE'),
    Type.Literal('EDW'),
    Type.Literal('NSW'),
    Type.Literal('STC'),
    Type.Literal('STCSL'),
  ],
  { ref: 'TaxCode', description: 'Tax codes used for employee tax' },
)

export type TaxCode = Static<typeof TaxCodeSchema>

export const EmployeeTaxSchema = Type.Object(
  {
    irdNumber: Type.Optional(
      Type.String({ description: 'The IRD Number.', examples: [111111111] }),
    ),
    taxCode: Type.Optional(TaxCodeSchema),
    specialTaxRatePercentage: Type.Optional(
      Type.Number({ description: 'Special tax rate percentage.', examples: [17.5] }),
    ),
    hasSpecialStudentLoanRate: Type.Optional(
      Type.Boolean({
        description: 'Does the employee have a special student loan rate?',
        examples: [true],
      }),
    ),
    specialStudentLoanRatePercentage: Type.Optional(
      Type.Number({ description: 'The employee student loan rate percentage.', examples: [2] }),
    ),
    isEligibleForKiwiSaver: Type.Optional(
      Type.Boolean({
        description:
          'The employee eligibility for KiwiSaver. Deprecated, replaced by kiwiSaverStatus. Omit this field from POST requests.',
        examples: [true],
        deprecated: true,
      }),
    ),
    esctRatePercentage: Type.Optional(
      Type.Number({ description: 'Employer superannuation contribution tax rate.', examples: [1] }),
    ),
    kiwiSaverContributions: Type.Optional(
      Type.Union(
        [
          Type.Literal('MakeContributions'),
          Type.Literal('OptOut'),
          Type.Literal('OnAContributionsHoliday'),
          Type.Literal('OnASavingsSuspension'),
          Type.Literal('NotCurrentlyAKiwiSaverMember'),
        ],
        {
          description:
            "Contribution Option which can be 'MakeContributions' 'OptOut', 'OnAContributionsHoliday', 'OnASavingsSuspension', 'NotCurrentlyAKiwiSaverMember' for employees without a KiwiSaver membership",
          examples: ['MakeContributions'],
        },
      ),
    ),
    kiwiSaverStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ActiveKiwiSaverMember'),
          Type.Literal('AutomaticallyEnrolledIntoKiwiSaver'),
          Type.Literal('EmployedForLessThan28Days'),
          Type.Literal('NotRequiredToBeAutomaticallyEnrolled'),
          Type.Literal('OptedIntoKiwiSaver'),
          Type.Literal('NotEligibleForKiwiSaver'),
        ],
        {
          description:
            'KiwiSaver eligibility. Required in POST requests for all tax codes except WT and NSW.',
          examples: ['ActiveKiwiSaverMember'],
        },
      ),
    ),
    kiwiSaverEmployeeContributionRatePercentage: Type.Optional(
      Type.Number({ description: 'Employee Contribution percentage.', examples: [4] }),
    ),
    kiwiSaverEmployerContributionRatePercentage: Type.Optional(
      Type.Number({ description: 'Employer Contribution percentage.', examples: [10] }),
    ),
    kiwiSaverEmployerSalarySacrificeContributionRatePercentage: Type.Optional(
      Type.Number({
        description: 'Employer Contribution through Salary Sacrifice percentage.',
        examples: [2],
      }),
    ),
    kiwiSaverOptOutDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Opt Out Date.',
        examples: ['2020-06-01T00:00:00'],
      }),
    ),
    kiwiSaverContributionHolidayEndDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Contribution holiday expiry date or end date.',
        examples: ['2019-06-01T00:00:00'],
      }),
    ),
    hasStudentLoanBalance: Type.Optional(
      Type.Boolean({
        description:
          'Does the employee have a remaining student loan balance? Set a remaining balance if you have received a letter from IR.',
        examples: [false],
      }),
    ),
    studentLoanBalance: Type.Optional(
      Type.Number({
        description: "The employee's student loan balance shown on the letter from IR.",
        examples: [30],
      }),
    ),
    studentLoanAsAt: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date of the letter from IR.',
        examples: ['2020-07-01T00:00:00'],
      }),
    ),
    registeredForGST: Type.Optional(
      Type.Boolean({
        description:
          'Is the employee registered for GST? Required in POST requests when taxCode is WT.',
        examples: [true],
      }),
    ),
  },
  { ref: 'EmployeeTax' },
)

export type EmployeeTax = Static<typeof EmployeeTaxSchema>

export const EmployeeTaxObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    employeeTax: Type.Optional(EmployeeTaxSchema),
  },
  { ref: 'EmployeeTaxObject' },
)

export type EmployeeTaxObject = Static<typeof EmployeeTaxObjectSchema>

export const EmployeeOpeningBalanceSchema = Type.Object(
  {
    periodEndDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The opening balance period end date.',
        examples: ['2020-07-01T00:00:00'],
      }),
    ),
    daysPaid: Type.Optional(Type.Integer({ description: 'The paid number of days.' })),
    unpaidWeeks: Type.Optional(Type.Integer({ description: 'The number of unpaid weeks.' })),
    grossEarnings: Type.Optional(
      Type.Number({ description: 'The gross earnings during the period.' }),
    ),
  },
  { ref: 'EmployeeOpeningBalance' },
)

export type EmployeeOpeningBalance = Static<typeof EmployeeOpeningBalanceSchema>

export const EmployeeOpeningBalancesObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    openingBalances: Type.Optional(Type.Array(EmployeeOpeningBalanceSchema)),
  },
  { ref: 'EmployeeOpeningBalancesObject' },
)

export type EmployeeOpeningBalancesObject = Static<typeof EmployeeOpeningBalancesObjectSchema>

export const EmployeeOpeningBalancesSchema = Type.Array(EmployeeOpeningBalanceSchema, {
  ref: 'EmployeeOpeningBalances',
})

export type EmployeeOpeningBalances = Static<typeof EmployeeOpeningBalancesSchema>

export const LeavePeriodSchema = Type.Object(
  {
    periodStartDate: Type.Optional(
      Type.String({ format: 'date', description: 'The Pay Period Start Date (YYYY-MM-DD)' }),
    ),
    periodEndDate: Type.Optional(
      Type.String({ format: 'date', description: 'The Pay Period End Date (YYYY-MM-DD)' }),
    ),
    numberOfUnits: Type.Optional(Type.Number({ description: 'The Number of Units for the leave' })),
    numberOfUnitsTaken: Type.Optional(
      Type.Number({ description: 'The number of units taken for the leave' }),
    ),
    typeOfUnits: Type.Optional(
      Type.String({ description: 'The type of units paid for the leave' }),
    ),
    typeOfUnitsTaken: Type.Optional(
      Type.String({ description: 'The type of units taken for the leave' }),
    ),
    periodStatus: Type.Optional(
      Type.Union([Type.Literal('Approved'), Type.Literal('Completed'), Type.Literal('Estimated')], {
        description: 'Status of leave',
      }),
    ),
  },
  { ref: 'LeavePeriod' },
)

export type LeavePeriod = Static<typeof LeavePeriodSchema>

export const EmployeeLeaveSchema = Type.Object(
  {
    leaveID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for LeaveType' }),
    ),
    leaveTypeID: Type.String({ format: 'uuid', description: 'The Xero identifier for LeaveType' }),
    description: Type.String({ description: 'The description of the leave  (max length = 50)' }),
    startDate: Type.String({ format: 'date', description: 'Start date of the leave (YYYY-MM-DD)' }),
    endDate: Type.String({ format: 'date', description: 'End date of the leave (YYYY-MM-DD)' }),
    periods: Type.Optional(
      Type.Array(LeavePeriodSchema, {
        description:
          'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
      }),
    ),
    updatedDateUTC: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC timestamp of last update to the leave type note',
      }),
    ),
  },
  { ref: 'EmployeeLeave' },
)

export type EmployeeLeave = Static<typeof EmployeeLeaveSchema>

export const EmployeeLeavesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    leave: Type.Optional(Type.Array(EmployeeLeaveSchema)),
  },
  { ref: 'EmployeeLeaves' },
)

export type EmployeeLeaves = Static<typeof EmployeeLeavesSchema>

export const EmployeeLeaveObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    leave: Type.Optional(EmployeeLeaveSchema),
  },
  { ref: 'EmployeeLeaveObject' },
)

export type EmployeeLeaveObject = Static<typeof EmployeeLeaveObjectSchema>

export const LeavePeriodsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    periods: Type.Optional(Type.Array(LeavePeriodSchema)),
  },
  { ref: 'LeavePeriods' },
)

export type LeavePeriods = Static<typeof LeavePeriodsSchema>

export const EmployeeLeaveBalanceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the leave type.', examples: ['Holiday'] }),
    ),
    leaveTypeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for leave type' }),
    ),
    balance: Type.Optional(
      Type.Number({
        description: 'The employees current balance for the corresponding leave type.',
      }),
    ),
    typeOfUnits: Type.Optional(
      Type.String({ description: 'The type of the units of the leave.', examples: ['hours'] }),
    ),
  },
  { ref: 'EmployeeLeaveBalance' },
)

export type EmployeeLeaveBalance = Static<typeof EmployeeLeaveBalanceSchema>

export const EmployeeLeaveBalancesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    leaveBalances: Type.Optional(Type.Array(EmployeeLeaveBalanceSchema)),
  },
  { ref: 'EmployeeLeaveBalances' },
)

export type EmployeeLeaveBalances = Static<typeof EmployeeLeaveBalancesSchema>

export const EmployeeStatutoryLeaveBalanceSchema = Type.Object(
  {
    leaveType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Sick'),
          Type.Literal('Adoption'),
          Type.Literal('Maternity'),
          Type.Literal('Paternity'),
          Type.Literal('Sharedparental'),
        ],
        { description: 'The type of statutory leave' },
      ),
    ),
    balanceRemaining: Type.Optional(
      Type.Number({
        description: 'The balance remaining for the corresponding leave type as of specified date.',
      }),
    ),
    units: Type.Optional(Type.Literal('Hours', { description: 'The units will be "Hours"' })),
  },
  { ref: 'EmployeeStatutoryLeaveBalance' },
)

export type EmployeeStatutoryLeaveBalance = Static<typeof EmployeeStatutoryLeaveBalanceSchema>

export const EmployeeStatutoryLeaveBalanceObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    leaveBalance: Type.Optional(EmployeeStatutoryLeaveBalanceSchema),
  },
  { ref: 'EmployeeStatutoryLeaveBalanceObject' },
)

export type EmployeeStatutoryLeaveBalanceObject = Static<
  typeof EmployeeStatutoryLeaveBalanceObjectSchema
>

export const EmployeeStatutoryLeaveSummarySchema = Type.Object(
  {
    statutoryLeaveID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The unique identifier (guid) of a statutory leave.',
      }),
    ),
    employeeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The unique identifier (guid) of the employee' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('Sick'),
          Type.Literal('Adoption'),
          Type.Literal('Maternity'),
          Type.Literal('Paternity'),
          Type.Literal('Sharedparental'),
        ],
        { description: 'The category of statutory leave' },
      ),
    ),
    startDate: Type.Optional(
      Type.String({ format: 'date', description: 'The date when the leave starts' }),
    ),
    endDate: Type.Optional(
      Type.String({ format: 'date', description: 'The date when the leave ends' }),
    ),
    isEntitled: Type.Optional(
      Type.Boolean({ description: 'Whether the leave was entitled to receive payment' }),
    ),
    status: Type.Optional(
      Type.Union(
        [Type.Literal('Pending'), Type.Literal('In-Progress'), Type.Literal('Completed')],
        { description: 'The status of the leave' },
      ),
    ),
  },
  { ref: 'EmployeeStatutoryLeaveSummary' },
)

export type EmployeeStatutoryLeaveSummary = Static<typeof EmployeeStatutoryLeaveSummarySchema>

export const EmployeeStatutoryLeavesSummariesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    statutoryLeaves: Type.Optional(Type.Array(EmployeeStatutoryLeaveSummarySchema)),
  },
  { ref: 'EmployeeStatutoryLeavesSummaries' },
)

export type EmployeeStatutoryLeavesSummaries = Static<typeof EmployeeStatutoryLeavesSummariesSchema>

export const EmployeeStatutorySickLeaveSchema = Type.Object(
  {
    statutoryLeaveID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The unique identifier (guid) of a statutory leave',
      }),
    ),
    employeeID: Type.String({
      format: 'uuid',
      description: 'The unique identifier (guid) of the employee',
    }),
    leaveTypeID: Type.String({
      format: 'uuid',
      description:
        'The unique identifier (guid) of the "Statutory Sick Leave (non-pensionable)" pay item',
    }),
    startDate: Type.String({ format: 'date', description: 'The date when the leave starts' }),
    endDate: Type.String({ format: 'date', description: 'The date when the leave ends' }),
    type: Type.Optional(
      Type.String({ description: 'the type of statutory leave', examples: ['Sick'] }),
    ),
    status: Type.Optional(
      Type.String({ description: 'the type of statutory leave', examples: ['Pending'] }),
    ),
    workPattern: Type.Array(Type.String(), {
      description:
        'The days of the work week the employee is scheduled to work at the time the leave is taken',
    }),
    isPregnancyRelated: Type.Boolean({
      description: 'Whether the sick leave was pregnancy related',
    }),
    sufficientNotice: Type.Boolean({
      description:
        'Whether the employee provided sufficient notice and documentation as required by the employer supporting the sick leave request',
    }),
    isEntitled: Type.Optional(
      Type.Boolean({ description: 'Whether the leave was entitled to receive payment' }),
    ),
    entitlementWeeksRequested: Type.Optional(
      Type.Number({ description: 'The amount of requested time (in weeks)' }),
    ),
    entitlementWeeksQualified: Type.Optional(
      Type.Number({
        description:
          'The amount of statutory sick leave time off (in weeks) that is available to take at the time the leave was requested',
      }),
    ),
    entitlementWeeksRemaining: Type.Optional(
      Type.Number({
        description:
          'A calculated amount of time (in weeks) that remains for the statutory sick leave period',
      }),
    ),
    overlapsWithOtherLeave: Type.Optional(
      Type.Boolean({
        description:
          "Whether another leave (Paternity, Shared Parental specifically) occurs during the requested leave's period. While this is allowed it could affect payment amounts",
      }),
    ),
    entitlementFailureReasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('UnableToCalculateAwe'),
          Type.Literal('AweLowerThanLel'),
          Type.Literal('NotQualifiedInPreviousPiw'),
          Type.Literal('ExceededMaximumEntitlementWeeksOfSsp'),
          Type.Literal('ExceededMaximumDurationOfPiw'),
          Type.Literal('SufficientNoticeNotGiven'),
        ]),
        {
          description:
            'If the leave requested was considered "not entitled", the reasons why are listed here.',
        },
      ),
    ),
  },
  { ref: 'EmployeeStatutorySickLeave' },
)

export type EmployeeStatutorySickLeave = Static<typeof EmployeeStatutorySickLeaveSchema>

export const EmployeeStatutorySickLeavesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    statutorySickLeave: Type.Optional(Type.Array(EmployeeStatutorySickLeaveSchema)),
  },
  { ref: 'EmployeeStatutorySickLeaves' },
)

export type EmployeeStatutorySickLeaves = Static<typeof EmployeeStatutorySickLeavesSchema>

export const EmployeeStatutorySickLeaveObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    statutorySickLeave: Type.Optional(EmployeeStatutorySickLeaveSchema),
  },
  { ref: 'EmployeeStatutorySickLeaveObject' },
)

export type EmployeeStatutorySickLeaveObject = Static<typeof EmployeeStatutorySickLeaveObjectSchema>

export const EmployeeLeaveTypeSchema = Type.Object(
  {
    leaveTypeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for leave type' }),
    ),
    scheduleOfAccrual: Type.Optional(
      Type.Union(
        [
          Type.Literal('AnnuallyAfter6Months'),
          Type.Literal('OnAnniversaryDate'),
          Type.Literal('PercentageOfGrossEarnings'),
          Type.Literal('NoAccruals'),
        ],
        { description: 'The schedule of accrual' },
      ),
    ),
    unitsAccruedAnnually: Type.Optional(
      Type.Number({
        description:
          'The number of units accrued for the leave annually. This is 0 when the ScheduleOfAccrual chosen is "NoAccruals"',
      }),
    ),
    typeOfUnitsToAccrue: Type.Optional(
      Type.String({ description: 'The type of units accrued for the leave annually' }),
    ),
    maximumToAccrue: Type.Optional(
      Type.Number({ description: 'The maximum number of units that can be accrued for the leave' }),
    ),
    openingBalance: Type.Optional(
      Type.Number({
        description:
          'The initial number of units assigned when the leave was added to the employee',
      }),
    ),
    openingBalanceTypeOfUnits: Type.Optional(
      Type.String({ description: 'The type of units for the opening balance' }),
    ),
    rateAccruedHourly: Type.Optional(Type.Number({ description: 'not supported in Payroll NZ' })),
    percentageOfGrossEarnings: Type.Optional(
      Type.Number({
        description:
          'Specific for scheduleOfAccrual having percentage of gross earnings. Identifies how much percentage of gross earnings is accrued per pay period.',
      }),
    ),
    includeHolidayPayEveryPay: Type.Optional(
      Type.Boolean({
        description:
          'Specific to Holiday pay. Flag determining if pay for leave type is added on each pay run.',
      }),
    ),
    showAnnualLeaveInAdvance: Type.Optional(
      Type.Boolean({
        description:
          'Specific to Annual Leave. Flag to include leave available to take in advance in the balance in the payslip',
      }),
    ),
    annualLeaveTotalAmountPaid: Type.Optional(
      Type.Number({ description: 'Specific to Annual Leave. Annual leave balance in dollars' }),
    ),
    scheduleOfAccrualDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date when an employee becomes entitled to their accrual.',
        examples: ['2020-01-19'],
      }),
    ),
  },
  { ref: 'EmployeeLeaveType' },
)

export type EmployeeLeaveType = Static<typeof EmployeeLeaveTypeSchema>

export const EmployeeLeaveTypesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    leaveTypes: Type.Optional(Type.Array(EmployeeLeaveTypeSchema)),
  },
  { ref: 'EmployeeLeaveTypes' },
)

export type EmployeeLeaveTypes = Static<typeof EmployeeLeaveTypesSchema>

export const EmployeeLeaveSetupSchema = Type.Object(
  {
    includeHolidayPay: Type.Optional(
      Type.Boolean({
        description: 'Identifier if holiday pay will be included in each payslip',
        examples: [false],
      }),
    ),
    holidayPayOpeningBalance: Type.Optional(
      Type.Number({
        description:
          'Initial holiday pay balance. A percentage — usually 8% — of gross earnings since their last work anniversary.',
        examples: [10.5],
      }),
    ),
    annualLeaveOpeningBalance: Type.Optional(
      Type.Number({
        description:
          'Initial annual leave balance. The balance at their last anniversary, less any leave taken since then and excluding accrued annual leave.',
        examples: [25.89],
      }),
    ),
    negativeAnnualLeaveBalancePaidAmount: Type.Optional(
      Type.Number({
        description: 'The dollar value of annual leave opening balance if negative.',
        examples: [10],
      }),
    ),
    SickLeaveToAccrueAnnually: Type.Optional(
      Type.Number({
        description:
          'Number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
        examples: [100.5],
      }),
    ),
    SickLeaveMaximumToAccrue: Type.Optional(
      Type.Number({
        description:
          'Maximum number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
        examples: [200.5],
      }),
    ),
    sickLeaveOpeningBalance: Type.Optional(
      Type.Number({
        description:
          "Initial sick leave balance. This will be positive unless they've taken sick leave in advance",
        examples: [10.5],
      }),
    ),
    SickLeaveScheduleOfAccrual: Type.Optional(
      Type.String({
        description: 'Set Schedule of Accrual Type for Sick Leave',
        examples: ['OnAnniversaryDate'],
      }),
    ),
    SickLeaveAnniversaryDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'If Sick Leave Schedule of Accrual is "OnAnniversaryDate", this is the date when entitled to Sick Leave. When null the Employee\'s start date is used as the anniversary date',
        examples: ['2020-01-19'],
      }),
    ),
    AnnualLeaveAnniversaryDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          "The first date the employee will accrue Annual Leave. When null the Employee's start date is used as the anniversary date",
        examples: ['2020-01-19'],
      }),
    ),
  },
  { ref: 'EmployeeLeaveSetup' },
)

export type EmployeeLeaveSetup = Static<typeof EmployeeLeaveSetupSchema>

export const EmployeeLeaveSetupObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    leaveSetup: Type.Optional(EmployeeLeaveSetupSchema),
  },
  { ref: 'EmployeeLeaveSetupObject' },
)

export type EmployeeLeaveSetupObject = Static<typeof EmployeeLeaveSetupObjectSchema>

export const EmployeeLeaveTypeObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    leaveType: Type.Optional(EmployeeLeaveTypeSchema),
  },
  { ref: 'EmployeeLeaveTypeObject' },
)

export type EmployeeLeaveTypeObject = Static<typeof EmployeeLeaveTypeObjectSchema>

export const EarningsTemplateSchema = Type.Object(
  {
    payTemplateEarningID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for the earnings template' }),
    ),
    ratePerUnit: Type.Optional(Type.Number({ description: 'The rate per unit' })),
    numberOfUnits: Type.Optional(Type.Number({ description: 'The rate per unit' })),
    fixedAmount: Type.Optional(Type.Number({ description: 'The fixed amount per period' })),
    earningsRateID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The corresponding earnings rate identifier' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The read-only name of the Earning Template.' }),
    ),
  },
  { ref: 'EarningsTemplate' },
)

export type EarningsTemplate = Static<typeof EarningsTemplateSchema>

export const EarningsTemplatesSchema = Type.Array(EarningsTemplateSchema, {
  ref: 'EarningsTemplates',
})

export type EarningsTemplates = Static<typeof EarningsTemplatesSchema>

export const EmployeePayTemplateSchema = Type.Object(
  {
    employeeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Unique identifier for the employee' }),
    ),
    earningTemplates: EarningsTemplatesSchema,
  },
  { ref: 'EmployeePayTemplate' },
)

export type EmployeePayTemplate = Static<typeof EmployeePayTemplateSchema>

export const EmployeePayTemplateObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    payTemplate: Type.Optional(EmployeePayTemplateSchema),
  },
  { ref: 'EmployeePayTemplateObject' },
)

export type EmployeePayTemplateObject = Static<typeof EmployeePayTemplateObjectSchema>

export const EmployeePayTemplatesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    payTemplate: Type.Optional(EmployeePayTemplateSchema),
  },
  { ref: 'EmployeePayTemplates' },
)

export type EmployeePayTemplates = Static<typeof EmployeePayTemplatesSchema>

export const EmployeeEarningsTemplatesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    earningTemplates: Type.Optional(Type.Array(EarningsTemplateSchema)),
  },
  { ref: 'EmployeeEarningsTemplates' },
)

export type EmployeeEarningsTemplates = Static<typeof EmployeeEarningsTemplatesSchema>

export const EarningsTemplateObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    earningTemplate: Type.Optional(EarningsTemplateSchema),
  },
  { ref: 'EarningsTemplateObject' },
)

export type EarningsTemplateObject = Static<typeof EarningsTemplateObjectSchema>

export const BenefitSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for superannuation' }),
    ),
    name: Type.String({ description: 'Name of the superannuations' }),
    category: Type.Union(
      [Type.Literal('KiwiSaver'), Type.Literal('ComplyingFund'), Type.Literal('Other')],
      { description: 'Superannuations Category type' },
    ),
    liabilityAccountId: Type.String({
      format: 'uuid',
      description: 'Xero identifier for Liability Account',
    }),
    expenseAccountId: Type.String({
      format: 'uuid',
      description: 'Xero identifier for Expense Account',
    }),
    calculationTypeNZ: Type.Optional(
      Type.Union([Type.Literal('FixedAmount'), Type.Literal('PercentageOfTaxableEarnings')], {
        description:
          'Calculation Type of the superannuation either FixedAmount or PercentageOfTaxableEarnings',
      }),
    ),
    standardAmount: Type.Optional(
      Type.Number({ description: 'Standard amount of the superannuation' }),
    ),
    percentage: Type.Optional(
      Type.Number({ description: 'Percentage of Taxable Earnings of the superannuation' }),
    ),
    companyMax: Type.Optional(
      Type.Number({ description: 'Company Maximum amount of the superannuation' }),
    ),
    currentRecord: Type.Optional(
      Type.Boolean({ description: 'Identifier of a record is active or not.' }),
    ),
  },
  { ref: 'Benefit' },
)

export type Benefit = Static<typeof BenefitSchema>

export const SuperannuationsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    benefits: Type.Optional(Type.Array(BenefitSchema)),
  },
  { ref: 'Superannuations' },
)

export type Superannuations = Static<typeof SuperannuationsSchema>

export const SuperannuationObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    benefit: Type.Optional(BenefitSchema),
  },
  { ref: 'SuperannuationObject' },
)

export type SuperannuationObject = Static<typeof SuperannuationObjectSchema>

export const DeductionSchema = Type.Object(
  {
    deductionId: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for Deduction' }),
    ),
    deductionName: Type.String({ description: 'Name of the deduction' }),
    deductionCategory: Type.Union(
      [
        Type.Literal('PayrollGiving'),
        Type.Literal('KiwiSaverVoluntaryContributions'),
        Type.Literal('Superannuation'),
        Type.Literal('NzOther'),
      ],
      { description: 'Deduction Category type' },
    ),
    liabilityAccountId: Type.String({
      format: 'uuid',
      description: 'Xero identifier for Liability Account',
    }),
    currentRecord: Type.Optional(
      Type.Boolean({ description: 'Identifier of a record is active or not.' }),
    ),
    standardAmount: Type.Optional(
      Type.Number({ description: 'Standard amount of the deduction.' }),
    ),
  },
  { ref: 'Deduction' },
)

export type Deduction = Static<typeof DeductionSchema>

export const DeductionsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    deductions: Type.Optional(Type.Array(DeductionSchema)),
  },
  { ref: 'Deductions' },
)

export type Deductions = Static<typeof DeductionsSchema>

export const DeductionObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    deduction: Type.Optional(DeductionSchema),
  },
  { ref: 'DeductionObject' },
)

export type DeductionObject = Static<typeof DeductionObjectSchema>

export const StatutoryDeductionCategorySchema = Type.Union(
  [
    Type.Literal('PriorityOrder'),
    Type.Literal('NonPriorityOrder'),
    Type.Literal('TableBased'),
    Type.Literal('ChildSupport'),
    Type.Literal('CourtFines'),
    Type.Literal('InlandRevenueArrears'),
    Type.Literal('MsdRepayments'),
    Type.Literal('StudentLoan'),
    Type.Literal('AdditionalStudentLoan'),
    Type.Literal('VoluntaryStudentLoan'),
    Type.Literal('KiwiSaver'),
  ],
  { ref: 'StatutoryDeductionCategory', description: 'Statutory Deduction Category' },
)

export type StatutoryDeductionCategory = Static<typeof StatutoryDeductionCategorySchema>

export const StatutoryDeductionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for earnings order' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the earnings order' })),
    statutoryDeductionCategory: Type.Optional(StatutoryDeductionCategorySchema),
    liabilityAccountId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier for Liability Account' }),
    ),
    currentRecord: Type.Optional(
      Type.Boolean({ description: 'Identifier of a record is active or not.' }),
    ),
  },
  { ref: 'StatutoryDeduction' },
)

export type StatutoryDeduction = Static<typeof StatutoryDeductionSchema>

export const StatutoryDeductionsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    statutoryDeductions: Type.Optional(Type.Array(StatutoryDeductionSchema)),
  },
  { ref: 'StatutoryDeductions' },
)

export type StatutoryDeductions = Static<typeof StatutoryDeductionsSchema>

export const StatutoryDeductionObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    statutoryDeduction: Type.Optional(StatutoryDeductionSchema),
  },
  { ref: 'StatutoryDeductionObject' },
)

export type StatutoryDeductionObject = Static<typeof StatutoryDeductionObjectSchema>

export const EarningsOrderSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero unique identifier for an earning rate' }),
    ),
    name: Type.String({ description: 'Name of the earning order' }),
    statutoryDeductionCategory: Type.Optional(StatutoryDeductionCategorySchema),
    liabilityAccountId: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier for Liability Account' }),
    ),
    currentRecord: Type.Optional(
      Type.Boolean({ description: 'Identifier of a record is active or not.', default: true }),
    ),
  },
  { ref: 'EarningsOrder' },
)

export type EarningsOrder = Static<typeof EarningsOrderSchema>

export const EarningsOrdersSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    statutoryDeductions: Type.Optional(Type.Array(EarningsOrderSchema)),
  },
  { ref: 'EarningsOrders' },
)

export type EarningsOrders = Static<typeof EarningsOrdersSchema>

export const EarningsOrderObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    statutoryDeduction: Type.Optional(EarningsOrderSchema),
  },
  { ref: 'EarningsOrderObject' },
)

export type EarningsOrderObject = Static<typeof EarningsOrderObjectSchema>

export const EarningsRateSchema = Type.Object(
  {
    earningsRateID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero unique identifier for an earning rate' }),
    ),
    name: Type.String({ description: 'Name of the earning rate' }),
    earningsType: Type.Union(
      [
        Type.Literal('Allowance'),
        Type.Literal('Backpay'),
        Type.Literal('Bonus'),
        Type.Literal('Commission'),
        Type.Literal('DiscretionaryPayments'),
        Type.Literal('HolidayPay'),
        Type.Literal('LumpSum'),
        Type.Literal('OtherEarnings'),
        Type.Literal('OtherGrossEarnings'),
        Type.Literal('OvertimeEarnings'),
        Type.Literal('RegularEarnings'),
        Type.Literal('SalarySacrificeForKiwiSaver'),
        Type.Literal('Tips(Direct)'),
        Type.Literal('Tips(Non-Direct)'),
        Type.Literal('WithholdingIncome'),
      ],
      { description: 'Indicates how an employee will be paid when taking this type of earning' },
    ),
    rateType: Type.Union(
      [
        Type.Literal('RatePerUnit'),
        Type.Literal('MultipleOfOrdinaryEarningsRate'),
        Type.Literal('FixedAmount'),
      ],
      { description: 'Indicates the type of the earning rate' },
    ),
    typeOfUnits: Type.String({ description: 'The type of units used to record earnings' }),
    currentRecord: Type.Optional(
      Type.Boolean({ description: 'Indicates whether an earning type is active' }),
    ),
    expenseAccountID: Type.String({
      format: 'uuid',
      description: 'The account that will be used for the earnings rate',
    }),
    ratePerUnit: Type.Optional(
      Type.Number({
        description: 'Default rate per unit (optional). Only applicable if RateType is RatePerUnit',
      }),
    ),
    multipleOfOrdinaryEarningsRate: Type.Optional(
      Type.Number({
        description:
          'This is the multiplier used to calculate the rate per unit, based on the employee’s ordinary earnings rate. For example, for time and a half enter 1.5. Only applicable if RateType is MultipleOfOrdinaryEarningsRate',
      }),
    ),
    fixedAmount: Type.Optional(
      Type.Number({ description: 'Optional Fixed Rate Amount. Applicable for FixedAmount Rate' }),
    ),
  },
  { ref: 'EarningsRate' },
)

export type EarningsRate = Static<typeof EarningsRateSchema>

export const EarningsRatesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    earningsRates: Type.Optional(Type.Array(EarningsRateSchema)),
  },
  { ref: 'EarningsRates' },
)

export type EarningsRates = Static<typeof EarningsRatesSchema>

export const EarningsRateObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    earningsRate: Type.Optional(EarningsRateSchema),
  },
  { ref: 'EarningsRateObject' },
)

export type EarningsRateObject = Static<typeof EarningsRateObjectSchema>

export const LeaveTypeSchema = Type.Object(
  {
    leaveTypeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero unique identifier for the leave type' }),
    ),
    name: Type.String({ description: 'Name of the leave type' }),
    isPaidLeave: Type.Boolean({
      description: 'Indicate that an employee will be paid when taking this type of leave',
    }),
    showOnPayslip: Type.Boolean({
      description:
        'Indicate that a balance for this leave type to be shown on the employee’s payslips',
    }),
    updatedDateUTC: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC timestamp of last update to the leave type note',
      }),
    ),
    isActive: Type.Optional(
      Type.Boolean({ description: 'Shows whether the leave type is active or not' }),
    ),
    typeOfUnits: Type.Optional(
      Type.String({ description: 'The type of units to be paid for the leave type' }),
    ),
    typeOfUnitsToAccrue: Type.Optional(
      Type.String({ description: 'The type of units to be accrued for the leave type' }),
    ),
  },
  { ref: 'LeaveType' },
)

export type LeaveType = Static<typeof LeaveTypeSchema>

export const LeaveTypesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    leaveTypes: Type.Optional(Type.Array(LeaveTypeSchema)),
  },
  { ref: 'LeaveTypes' },
)

export type LeaveTypes = Static<typeof LeaveTypesSchema>

export const LeaveTypeObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    leaveType: Type.Optional(LeaveTypeSchema),
  },
  { ref: 'LeaveTypeObject' },
)

export type LeaveTypeObject = Static<typeof LeaveTypeObjectSchema>

export const ReimbursementSchema = Type.Object(
  {
    reimbursementID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero unique identifier for a reimbursement' }),
    ),
    name: Type.String({ description: 'Name of the reimbursement' }),
    accountID: Type.String({
      format: 'uuid',
      description: 'Xero unique identifier for the account used for the reimbursement',
    }),
    currentRecord: Type.Optional(
      Type.Boolean({ description: 'Indicates that whether the reimbursement is active' }),
    ),
    reimbursementCategory: Type.Optional(
      Type.Union([Type.Literal('GST'), Type.Literal('NoGST'), Type.Literal('GSTInclusive')], {
        description: 'See Reimbursement Categories',
      }),
    ),
    calculationType: Type.Optional(
      Type.Union(
        [Type.Literal('Unknown'), Type.Literal('FixedAmount'), Type.Literal('RatePerUnit')],
        { description: 'See Calculation Types' },
      ),
    ),
    standardAmount: Type.Optional(
      Type.String({
        description: 'Optional Fixed Rate Amount. Applicable when calculation type is Fixed Amount',
      }),
    ),
    standardTypeOfUnits: Type.Optional(
      Type.Union([Type.Literal('Hours'), Type.Literal('km')], {
        description: 'Optional Type Of Units. Applicable when calculation type is Rate Per Unit',
      }),
    ),
    standardRatePerUnit: Type.Optional(
      Type.Number({
        description: 'Optional Rate Per Unit. Applicable when calculation type is Rate Per Unit',
      }),
    ),
  },
  { ref: 'Reimbursement' },
)

export type Reimbursement = Static<typeof ReimbursementSchema>

export const ReimbursementsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    reimbursements: Type.Optional(Type.Array(ReimbursementSchema)),
  },
  { ref: 'Reimbursements' },
)

export type Reimbursements = Static<typeof ReimbursementsSchema>

export const ReimbursementObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    reimbursement: Type.Optional(ReimbursementSchema),
  },
  { ref: 'ReimbursementObject' },
)

export type ReimbursementObject = Static<typeof ReimbursementObjectSchema>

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
      Type.Union(
        [
          Type.Literal('Draft'),
          Type.Literal('Approved'),
          Type.Literal('Completed'),
          Type.Literal('Requested'),
        ],
        { description: 'Status of the timesheet' },
      ),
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

export const CalendarTypeSchema = Type.Union(
  [
    Type.Literal('Weekly'),
    Type.Literal('Fortnightly'),
    Type.Literal('FourWeekly'),
    Type.Literal('Monthly'),
    Type.Literal('Annual'),
    Type.Literal('Quarterly'),
    Type.Literal('TwiceMonthly'),
  ],
  { ref: 'CalendarType', description: 'Calendar type of the pay run' },
)

export type CalendarType = Static<typeof CalendarTypeSchema>

export const PayRunCalendarSchema = Type.Object(
  {
    payrollCalendarID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero unique identifier for the payroll calendar',
      }),
    ),
    name: Type.String({ description: 'Name of the calendar' }),
    calendarType: CalendarTypeSchema,
    periodStartDate: Type.String({
      format: 'date',
      description: 'Period start date of the calendar',
    }),
    periodEndDate: Type.Optional(
      Type.String({ format: 'date', description: 'Period end date of the calendar' }),
    ),
    paymentDate: Type.String({ format: 'date', description: 'Payment date of the calendar' }),
    updatedDateUTC: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UTC timestamp of the last update to the pay run calendar',
      }),
    ),
  },
  { ref: 'PayRunCalendar' },
)

export type PayRunCalendar = Static<typeof PayRunCalendarSchema>

export const PayRunCalendarsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    payRunCalendars: Type.Optional(Type.Array(PayRunCalendarSchema)),
  },
  { ref: 'PayRunCalendars' },
)

export type PayRunCalendars = Static<typeof PayRunCalendarsSchema>

export const PayRunCalendarObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    payRunCalendar: Type.Optional(PayRunCalendarSchema),
  },
  { ref: 'PayRunCalendarObject' },
)

export type PayRunCalendarObject = Static<typeof PayRunCalendarObjectSchema>

export const BankAccountSchema = Type.Object(
  {
    accountName: Type.String({ description: 'Bank account name (max length = 32)' }),
    accountNumber: Type.String({
      description: 'Bank account number (digits only; max length = 8)',
    }),
    sortCode: Type.String({ description: 'Bank account sort code (6 digits)' }),
    particulars: Type.Optional(
      Type.String({ description: 'Particulars that appear on the statement.' }),
    ),
    code: Type.Optional(
      Type.String({ description: 'Code of a transaction that appear on the statement.' }),
    ),
    dollarAmount: Type.Optional(Type.Number({ description: 'Dollar amount of a transaction.' })),
    reference: Type.Optional(
      Type.String({
        description: 'Statement Text/reference for a transaction that appear on the statement.',
      }),
    ),
    calculationType: Type.Optional(
      Type.Union([Type.Literal('FixedAmount'), Type.Literal('Balance')], {
        description: "Calculation type for the transaction can be 'Fixed Amount' or 'Balance'",
      }),
    ),
  },
  { ref: 'BankAccount' },
)

export type BankAccount = Static<typeof BankAccountSchema>

export const PaymentMethodSchema = Type.Object(
  {
    paymentMethod: Type.Optional(
      Type.Union([Type.Literal('Cheque'), Type.Literal('Electronically'), Type.Literal('Manual')], {
        description: 'The payment method code',
      }),
    ),
    bankAccounts: Type.Optional(Type.Array(BankAccountSchema)),
  },
  { ref: 'PaymentMethod' },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const PaymentMethodObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    paymentMethod: Type.Optional(PaymentMethodSchema),
  },
  { ref: 'PaymentMethodObject' },
)

export type PaymentMethodObject = Static<typeof PaymentMethodObjectSchema>

export const SalaryAndWageSchema = Type.Object(
  {
    salaryAndWagesID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero unique identifier for a salary and wages record',
      }),
    ),
    earningsRateID: Type.String({
      format: 'uuid',
      description: 'Xero unique identifier for an earnings rate',
    }),
    numberOfUnitsPerWeek: Type.Number({
      description: 'The Number of Units per week for the corresponding salary and wages',
    }),
    ratePerUnit: Type.Optional(
      Type.Number({ description: 'The rate of each unit for the corresponding salary and wages' }),
    ),
    numberOfUnitsPerDay: Type.Number({
      description: 'The Number of Units per day for the corresponding salary and wages',
    }),
    daysPerWeek: Type.Optional(Type.Number({ description: 'The days per week for the salary.' })),
    effectiveFrom: Type.String({
      format: 'date',
      description: 'The effective date of the corresponding salary and wages',
    }),
    annualSalary: Type.Number({ description: 'The annual salary' }),
    status: Type.Union([Type.Literal('Active'), Type.Literal('Pending'), Type.Literal('History')], {
      description: 'The current status of the corresponding salary and wages',
    }),
    paymentType: Type.Union([Type.Literal('Salary'), Type.Literal('Hourly')], {
      description: 'The type of the payment of the corresponding salary and wages',
    }),
    workPatternType: Type.Optional(
      Type.Union([Type.Literal('DaysAndHours'), Type.Literal('RegularWeek')], {
        description: 'The type of the Working Pattern of the corresponding salary and wages',
      }),
    ),
  },
  { ref: 'SalaryAndWage' },
)

export type SalaryAndWage = Static<typeof SalaryAndWageSchema>

export const SalaryAndWagesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    salaryAndWages: Type.Optional(Type.Array(SalaryAndWageSchema)),
  },
  { ref: 'SalaryAndWages' },
)

export type SalaryAndWages = Static<typeof SalaryAndWagesSchema>

export const SalaryAndWageObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    salaryAndWages: Type.Optional(SalaryAndWageSchema),
  },
  { ref: 'SalaryAndWageObject' },
)

export type SalaryAndWageObject = Static<typeof SalaryAndWageObjectSchema>

export const EarningsLineSchema = Type.Object(
  {
    earningsLineID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier for payroll earnings line' }),
    ),
    earningsRateID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier for payroll earnings rate' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'name of earnings rate for display in UI' }),
    ),
    ratePerUnit: Type.Optional(Type.Number({ description: 'Rate per unit for earnings line' })),
    numberOfUnits: Type.Optional(Type.Number({ description: 'Earnings number of units' })),
    fixedAmount: Type.Optional(
      Type.Number({
        description: 'Earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
      }),
    ),
    amount: Type.Optional(Type.Number({ description: 'The amount of the earnings line.' })),
    isLinkedToTimesheet: Type.Optional(
      Type.Boolean({
        description:
          'Identifies if the earnings is taken from the timesheet. False for earnings line',
      }),
    ),
    isAverageDailyPayRate: Type.Optional(
      Type.Boolean({
        description: 'Identifies if the earnings is using an average daily pay rate',
      }),
    ),
    isSystemGenerated: Type.Optional(
      Type.Boolean({
        description: 'Flag to identify whether the earnings line is system generated or not.',
      }),
    ),
  },
  { ref: 'EarningsLine' },
)

export type EarningsLine = Static<typeof EarningsLineSchema>

export const EarningsLinesSchema = Type.Array(EarningsLineSchema, { ref: 'EarningsLines' })

export type EarningsLines = Static<typeof EarningsLinesSchema>

export const LeaveEarningsLineSchema = Type.Object(
  {
    earningsLineID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier for payroll earnings line' }),
    ),
    earningsRateID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for payroll leave earnings rate',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'name of earnings rate for display in UI' }),
    ),
    ratePerUnit: Type.Optional(
      Type.Number({ description: 'Rate per unit for leave earnings line' }),
    ),
    numberOfUnits: Type.Optional(Type.Number({ description: 'Leave earnings number of units' })),
    fixedAmount: Type.Optional(
      Type.Number({
        description:
          'Leave earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
      }),
    ),
    amount: Type.Optional(Type.Number({ description: 'The amount of the earnings line.' })),
    isLinkedToTimesheet: Type.Optional(
      Type.Boolean({
        description:
          'Identifies if the leave earnings is taken from the timesheet. False for leave earnings line',
      }),
    ),
    isAverageDailyPayRate: Type.Optional(
      Type.Boolean({
        description: 'Identifies if the earnings is using an average daily pay rate',
      }),
    ),
    isSystemGenerated: Type.Optional(
      Type.Boolean({
        description: 'Flag to identify whether the earnings line is system generated or not.',
      }),
    ),
  },
  { ref: 'LeaveEarningsLine' },
)

export type LeaveEarningsLine = Static<typeof LeaveEarningsLineSchema>

export const LeaveEarningsLinesSchema = Type.Array(LeaveEarningsLineSchema, {
  ref: 'LeaveEarningsLines',
})

export type LeaveEarningsLines = Static<typeof LeaveEarningsLinesSchema>

export const TimesheetEarningsLineSchema = Type.Object(
  {
    earningsLineID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier for payroll earnings line' }),
    ),
    earningsRateID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for payroll leave earnings rate',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'name of earnings rate for display in UI' }),
    ),
    ratePerUnit: Type.Optional(
      Type.Number({ description: 'Rate per unit for leave earnings line' }),
    ),
    numberOfUnits: Type.Optional(Type.Number({ description: 'Leave earnings number of units' })),
    fixedAmount: Type.Optional(
      Type.Number({
        description:
          'Leave earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
      }),
    ),
    amount: Type.Optional(Type.Number({ description: 'The amount of the earnings line.' })),
    isLinkedToTimesheet: Type.Optional(
      Type.Boolean({
        description:
          'Identifies if the leave earnings is taken from the timesheet. False for leave earnings line',
      }),
    ),
    isAverageDailyPayRate: Type.Optional(
      Type.Boolean({
        description: 'Identifies if the earnings is using an average daily pay rate',
      }),
    ),
    isSystemGenerated: Type.Optional(
      Type.Boolean({
        description: 'Flag to identify whether the earnings line is system generated or not.',
      }),
    ),
  },
  { ref: 'TimesheetEarningsLine' },
)

export type TimesheetEarningsLine = Static<typeof TimesheetEarningsLineSchema>

export const TimesheetEarningsLinesSchema = Type.Array(TimesheetEarningsLineSchema, {
  ref: 'TimesheetEarningsLines',
})

export type TimesheetEarningsLines = Static<typeof TimesheetEarningsLinesSchema>

export const DeductionLineSchema = Type.Object(
  {
    deductionTypeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier for payroll deduction' }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'name of earnings rate for display in UI' }),
    ),
    amount: Type.Optional(Type.Number({ description: 'The amount of the deduction line' })),
    subjectToTax: Type.Optional(
      Type.Boolean({ description: 'Identifies if the deduction is subject to tax' }),
    ),
    percentage: Type.Optional(Type.Number({ description: 'Deduction rate percentage' })),
  },
  { ref: 'DeductionLine' },
)

export type DeductionLine = Static<typeof DeductionLineSchema>

export const DeductionLinesSchema = Type.Array(DeductionLineSchema, { ref: 'DeductionLines' })

export type DeductionLines = Static<typeof DeductionLinesSchema>

export const ReimbursementLineSchema = Type.Object(
  {
    reimbursementTypeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier for payroll reimbursement' }),
    ),
    description: Type.Optional(Type.String({ description: 'Reimbursement line description' })),
    amount: Type.Optional(Type.Number({ description: 'Reimbursement amount' })),
    ratePerUnit: Type.Optional(
      Type.Number({ description: 'Rate per unit for leave earnings line' }),
    ),
    numberOfUnits: Type.Optional(Type.Number({ description: 'Leave earnings number of units' })),
  },
  { ref: 'ReimbursementLine' },
)

export type ReimbursementLine = Static<typeof ReimbursementLineSchema>

export const ReimbursementLinesSchema = Type.Array(ReimbursementLineSchema, {
  ref: 'ReimbursementLines',
})

export type ReimbursementLines = Static<typeof ReimbursementLinesSchema>

export const LeaveAccrualLineSchema = Type.Object(
  {
    leaveTypeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier for the Leave type' }),
    ),
    numberOfUnits: Type.Optional(Type.Number({ description: 'Leave accrual number of units' })),
  },
  { ref: 'LeaveAccrualLine' },
)

export type LeaveAccrualLine = Static<typeof LeaveAccrualLineSchema>

export const LeaveAccrualLinesSchema = Type.Array(LeaveAccrualLineSchema, {
  ref: 'LeaveAccrualLines',
})

export type LeaveAccrualLines = Static<typeof LeaveAccrualLinesSchema>

export const SuperannuationLineSchema = Type.Object(
  {
    superannuationTypeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for payroll superannuation type',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'Benefit display name' })),
    amount: Type.Optional(Type.Number({ description: 'The amount of the superannuation line' })),
    fixedAmount: Type.Optional(Type.Number({ description: 'Superannuation fixed amount' })),
    percentage: Type.Optional(Type.Number({ description: 'Superannuation rate percentage' })),
    manualAdjustment: Type.Optional(Type.Boolean({ description: 'manual adjustment made' })),
  },
  { ref: 'SuperannuationLine' },
)

export type SuperannuationLine = Static<typeof SuperannuationLineSchema>

export const SuperannuationLinesSchema = Type.Array(SuperannuationLineSchema, {
  ref: 'SuperannuationLines',
})

export type SuperannuationLines = Static<typeof SuperannuationLinesSchema>

export const PaymentLineSchema = Type.Object(
  {
    paymentLineID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier for payroll payment line' }),
    ),
    amount: Type.Optional(Type.Number({ description: 'The amount of the payment line' })),
    accountNumber: Type.Optional(Type.String({ description: 'The account number' })),
    sortCode: Type.Optional(Type.String({ description: 'The account sort code' })),
    accountName: Type.Optional(Type.String({ description: 'The account name' })),
  },
  { ref: 'PaymentLine' },
)

export type PaymentLine = Static<typeof PaymentLineSchema>

export const PaymentLinesSchema = Type.Array(PaymentLineSchema, { ref: 'PaymentLines' })

export type PaymentLines = Static<typeof PaymentLinesSchema>

export const TaxLineSchema = Type.Object(
  {
    taxLineID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier for payroll tax line' }),
    ),
    description: Type.Optional(Type.String({ description: 'Tax line description' })),
    amount: Type.Optional(Type.Number({ description: 'The amount of the tax line' })),
    globalTaxTypeID: Type.Optional(Type.String({ description: 'Tax type ID' })),
    manualAdjustment: Type.Optional(
      Type.Boolean({ description: 'Identifies if the tax line is a manual adjustment' }),
    ),
  },
  { ref: 'TaxLine' },
)

export type TaxLine = Static<typeof TaxLineSchema>

export const TaxLinesSchema = Type.Array(TaxLineSchema, { ref: 'TaxLines' })

export type TaxLines = Static<typeof TaxLinesSchema>

export const StatutoryDeductionLineSchema = Type.Object(
  {
    statutoryDeductionTypeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for payroll statutory deduction type',
      }),
    ),
    amount: Type.Optional(
      Type.Number({ description: 'The amount of the statutory deduction line' }),
    ),
    fixedAmount: Type.Optional(Type.Number({ description: 'Fixed Amount' })),
    manualAdjustment: Type.Optional(
      Type.Boolean({ description: 'Identifies if the tax line is a manual adjustment' }),
    ),
  },
  { ref: 'StatutoryDeductionLine' },
)

export type StatutoryDeductionLine = Static<typeof StatutoryDeductionLineSchema>

export const StatutoryDeductionLinesSchema = Type.Array(StatutoryDeductionLineSchema, {
  ref: 'StatutoryDeductionLines',
})

export type StatutoryDeductionLines = Static<typeof StatutoryDeductionLinesSchema>

export const TaxSettingsSchema = Type.Object(
  {
    periodUnits: Type.Optional(
      Type.Number({ description: 'The number of units for the period type' }),
    ),
    periodType: Type.Optional(
      Type.Union([Type.Literal('weeks'), Type.Literal('months')], {
        description: 'The type of period ("weeks" or "months")',
        examples: ['weeks'],
      }),
    ),
    taxCode: Type.Optional(TaxCodeSchema),
    specialTaxRate: Type.Optional(Type.String({ description: 'Tax rate for STC and WT' })),
    lumpSumTaxCode: Type.Optional(Type.String({ description: 'Tax code for a lump sum amount' })),
    lumpSumAmount: Type.Optional(Type.String({ description: 'The total of the lump sum amount' })),
  },
  { ref: 'TaxSettings' },
)

export type TaxSettings = Static<typeof TaxSettingsSchema>

export const GrossEarningsHistorySchema = Type.Object(
  {
    daysPaid: Type.Optional(
      Type.Integer({
        description: 'Number of days the employee worked in the pay period (0 - 365)',
      }),
    ),
    unpaidWeeks: Type.Optional(
      Type.Integer({
        description: "Number of full weeks the employee didn't work in the pay period (0 - 52)",
      }),
    ),
  },
  { ref: 'GrossEarningsHistory' },
)

export type GrossEarningsHistory = Static<typeof GrossEarningsHistorySchema>

export const PaySlipSchema = Type.Object(
  {
    paySlipID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for a PaySlip' }),
    ),
    employeeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for payroll employee' }),
    ),
    payRunID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for the associated payrun' }),
    ),
    lastEdited: Type.Optional(
      Type.String({ format: 'date', description: 'The date payslip was last updated' }),
    ),
    firstName: Type.Optional(Type.String({ description: 'Employee first name' })),
    lastName: Type.Optional(Type.String({ description: 'Employee last name' })),
    totalEarnings: Type.Optional(
      Type.Number({
        description: 'Total earnings before any deductions. Same as gross earnings for NZ.',
      }),
    ),
    grossEarnings: Type.Optional(
      Type.Number({
        description: 'Total earnings before any deductions. Same as total earnings for NZ.',
      }),
    ),
    totalPay: Type.Optional(Type.Number({ description: 'The employee net pay' })),
    totalEmployerTaxes: Type.Optional(
      Type.Number({ description: "The employer's tax obligation" }),
    ),
    totalEmployeeTaxes: Type.Optional(
      Type.Number({
        description: "The part of an employee's earnings that is deducted for tax purposes",
      }),
    ),
    totalDeductions: Type.Optional(
      Type.Number({
        description: "Total amount subtracted from an employee's earnings to reach total pay",
      }),
    ),
    totalReimbursements: Type.Optional(
      Type.Number({
        description:
          'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
      }),
    ),
    totalStatutoryDeductions: Type.Optional(
      Type.Number({
        description: "Total amounts required by law to subtract from the employee's earnings",
      }),
    ),
    totalSuperannuation: Type.Optional(
      Type.Number({
        description:
          'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
      }),
    ),
    bacsHash: Type.Optional(Type.String({ description: 'BACS Service User Number' })),
    paymentMethod: Type.Optional(
      Type.Union([Type.Literal('Cheque'), Type.Literal('Electronically'), Type.Literal('Manual')], {
        description: 'The payment method code',
      }),
    ),
    earningsLines: Type.Optional(EarningsLinesSchema),
    leaveEarningsLines: Type.Optional(LeaveEarningsLinesSchema),
    timesheetEarningsLines: Type.Optional(TimesheetEarningsLinesSchema),
    deductionLines: Type.Optional(DeductionLinesSchema),
    reimbursementLines: Type.Optional(ReimbursementLinesSchema),
    leaveAccrualLines: Type.Optional(LeaveAccrualLinesSchema),
    superannuationLines: Type.Optional(SuperannuationLinesSchema),
    paymentLines: Type.Optional(PaymentLinesSchema),
    employeeTaxLines: Type.Optional(TaxLinesSchema),
    employerTaxLines: Type.Optional(TaxLinesSchema),
    statutoryDeductionLines: Type.Optional(StatutoryDeductionLinesSchema),
    taxSettings: Type.Optional(TaxSettingsSchema),
    grossEarningsHistory: Type.Optional(GrossEarningsHistorySchema),
  },
  { ref: 'PaySlip' },
)

export type PaySlip = Static<typeof PaySlipSchema>

export const PayRunSchema = Type.Object(
  {
    payRunID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero unique identifier for the pay run' }),
    ),
    payrollCalendarID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero unique identifier for the payroll calendar',
      }),
    ),
    periodStartDate: Type.Optional(
      Type.String({ format: 'date', description: 'Period start date of the payroll calendar' }),
    ),
    periodEndDate: Type.Optional(
      Type.String({ format: 'date', description: 'Period end date of the payroll calendar' }),
    ),
    paymentDate: Type.Optional(
      Type.String({ format: 'date', description: 'Payment date of the pay run' }),
    ),
    totalCost: Type.Optional(Type.Number({ description: 'Total cost of the pay run' })),
    totalPay: Type.Optional(Type.Number({ description: 'Total pay of the pay run' })),
    payRunStatus: Type.Optional(
      Type.Union([Type.Literal('Draft'), Type.Literal('Posted')], {
        description: 'Pay run status',
      }),
    ),
    payRunType: Type.Optional(
      Type.Union(
        [Type.Literal('Scheduled'), Type.Literal('Unscheduled'), Type.Literal('EarlierYearUpdate')],
        { description: 'Pay run type' },
      ),
    ),
    calendarType: Type.Optional(CalendarTypeSchema),
    postedDateTime: Type.Optional(
      Type.String({ format: 'date', description: 'Posted date time of the pay run' }),
    ),
    paySlips: Type.Optional(Type.Array(PaySlipSchema)),
  },
  { ref: 'PayRun' },
)

export type PayRun = Static<typeof PayRunSchema>

export const PayRunsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    payRuns: Type.Optional(Type.Array(PayRunSchema)),
  },
  { ref: 'PayRuns' },
)

export type PayRuns = Static<typeof PayRunsSchema>

export const PayRunObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    payRun: Type.Optional(PayRunSchema),
  },
  { ref: 'PayRunObject' },
)

export type PayRunObject = Static<typeof PayRunObjectSchema>

export const PaySlipObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    paySlip: Type.Optional(PaySlipSchema),
  },
  { ref: 'PaySlipObject' },
)

export type PaySlipObject = Static<typeof PaySlipObjectSchema>

export const PaySlipsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    paySlips: Type.Optional(Type.Array(PaySlipSchema)),
  },
  { ref: 'PaySlips' },
)

export type PaySlips = Static<typeof PaySlipsSchema>

export const AccountSchema = Type.Object(
  {
    accountID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for Settings.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('PAYELIABILITY'),
          Type.Literal('WAGESPAYABLE'),
          Type.Literal('WAGESEXPENSE'),
          Type.Literal('BANK'),
        ],
        { description: 'The assigned AccountType' },
      ),
    ),
    code: Type.Optional(Type.String({ description: 'A unique 3 digit number for each Account' })),
    name: Type.Optional(Type.String({ description: 'Name of the Account.' })),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const AccountsSchema = Type.Object(
  { accounts: Type.Optional(Type.Array(AccountSchema)) },
  { ref: 'Accounts' },
)

export type Accounts = Static<typeof AccountsSchema>

export const SettingsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    settings: Type.Optional(AccountsSchema),
  },
  { ref: 'Settings' },
)

export type Settings = Static<typeof SettingsSchema>

export const BankAccountsSchema = Type.Array(BankAccountSchema, { ref: 'BankAccounts' })

export type BankAccounts = Static<typeof BankAccountsSchema>

export const TrackingCategorySchema = Type.Object(
  {
    employeeGroupsTrackingCategoryID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero identifier for Employee groups tracking category.',
      }),
    ),
    timesheetTrackingCategoryID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The Xero identifier for Timesheet tracking category.',
      }),
    ),
  },
  { ref: 'TrackingCategory' },
)

export type TrackingCategory = Static<typeof TrackingCategorySchema>

export const TrackingCategoriesSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    trackingCategories: Type.Optional(TrackingCategorySchema),
  },
  { ref: 'TrackingCategories' },
)

export type TrackingCategories = Static<typeof TrackingCategoriesSchema>

export const WorkingWeekSchema = Type.Object(
  {
    monday: Type.Number({ description: 'The number of hours worked on a Monday' }),
    tuesday: Type.Number({ description: 'The number of hours worked on a Tuesday' }),
    wednesday: Type.Number({ description: 'The number of hours worked on a Wednesday' }),
    thursday: Type.Number({ description: 'The number of hours worked on a Thursday' }),
    friday: Type.Number({ description: 'The number of hours worked on a Friday' }),
    saturday: Type.Number({ description: 'The number of hours worked on a Saturday' }),
    sunday: Type.Number({ description: 'The number of hours worked on a Sunday' }),
  },
  { ref: 'WorkingWeek' },
)

export type WorkingWeek = Static<typeof WorkingWeekSchema>

export const WorkingWeeksSchema = Type.Array(WorkingWeekSchema, { ref: 'WorkingWeeks' })

export type WorkingWeeks = Static<typeof WorkingWeeksSchema>

export const EmployeeWorkingPatternSchema = Type.Object(
  {
    payeeWorkingPatternID: Type.String({
      format: 'uuid',
      description: 'The Xero identifier for for Employee working pattern',
    }),
    effectiveFrom: Type.String({
      format: 'date',
      description: 'The effective date of the corresponding salary and wages',
    }),
  },
  { ref: 'EmployeeWorkingPattern' },
)

export type EmployeeWorkingPattern = Static<typeof EmployeeWorkingPatternSchema>

export const EmployeeWorkingPatternsSchema = Type.Array(EmployeeWorkingPatternSchema, {
  ref: 'EmployeeWorkingPatterns',
})

export type EmployeeWorkingPatterns = Static<typeof EmployeeWorkingPatternsSchema>

export const EmployeeWorkingPatternsObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    payeeWorkingPatterns: Type.Optional(EmployeeWorkingPatternsSchema),
  },
  { ref: 'EmployeeWorkingPatternsObject' },
)

export type EmployeeWorkingPatternsObject = Static<typeof EmployeeWorkingPatternsObjectSchema>

export const EmployeeWorkingPatternWithWorkingWeeksSchema = Type.Object(
  {
    payeeWorkingPatternID: Type.String({
      format: 'uuid',
      description: 'The Xero identifier for for Employee working pattern',
    }),
    effectiveFrom: Type.String({
      format: 'date',
      description: 'The effective date of the corresponding salary and wages',
    }),
    workingWeeks: Type.Optional(WorkingWeeksSchema),
  },
  { ref: 'EmployeeWorkingPatternWithWorkingWeeks' },
)

export type EmployeeWorkingPatternWithWorkingWeeks = Static<
  typeof EmployeeWorkingPatternWithWorkingWeeksSchema
>

export const EmployeeWorkingPatternWithWorkingWeeksRequestSchema = Type.Object(
  {
    effectiveFrom: Type.String({
      format: 'date',
      description: 'The effective date of the corresponding salary and wages',
    }),
    workingWeeks: WorkingWeeksSchema,
  },
  { ref: 'EmployeeWorkingPatternWithWorkingWeeksRequest' },
)

export type EmployeeWorkingPatternWithWorkingWeeksRequest = Static<
  typeof EmployeeWorkingPatternWithWorkingWeeksRequestSchema
>

export const EmployeeWorkingPatternWithWorkingWeeksObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    payeeWorkingPattern: Type.Optional(EmployeeWorkingPatternWithWorkingWeeksSchema),
  },
  { ref: 'EmployeeWorkingPatternWithWorkingWeeksObject' },
)

export type EmployeeWorkingPatternWithWorkingWeeksObject = Static<
  typeof EmployeeWorkingPatternWithWorkingWeeksObjectSchema
>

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
