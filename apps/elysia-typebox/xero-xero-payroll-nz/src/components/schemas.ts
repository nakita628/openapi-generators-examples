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

export const AddressSchema = t.Object({
  addressLine1: t.String({
    example: '19 Taranaki Street',
    description: 'Address line 1 for employee home address',
  }),
  addressLine2: t.Optional(
    t.String({ example: 'Apt 4', description: 'Address line 2 for employee home address' }),
  ),
  city: t.String({ example: 'Wellington', description: 'Suburb for employee home address' }),
  suburb: t.Optional(
    t.String({ example: 'Te Aro', description: 'Suburb for employee home address' }),
  ),
  postCode: t.String({ example: 6011, description: 'PostCode for employee home address' }),
  countryName: t.Optional(
    t.String({ example: 'NEW ZEALAND', description: 'Country of HomeAddress' }),
  ),
})

export const EmployeeSchema = t.Object({
  employeeID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'd90457c4-f1be-4f2e-b4e3-f766390a7e30',
      description: 'Xero unique identifier for the employee',
    }),
  ),
  title: t.Optional(t.String({ example: 'Mrs', description: 'Title of the employee' })),
  firstName: t.String({ example: 'Karen', description: 'First name of employee' }),
  lastName: t.String({ example: 'Jones', description: 'Last name of employee' }),
  dateOfBirth: t.Date({
    example: '2019-01-02',
    description: 'Date of birth of the employee (YYYY-MM-DD)',
  }),
  address: AddressSchema,
  email: t.Optional(
    t.String({ example: 'developer@me.com', description: 'The email address for the employee' }),
  ),
  gender: t.Optional(
    t.UnionEnum(['M', 'F'], {
      example: 'F',
      description: 'The employee’s gender',
      default: undefined,
    }),
  ),
  phoneNumber: t.Optional(
    t.String({ example: '415-555-1212', description: 'Employee phone number' }),
  ),
  startDate: t.Optional(
    t.Date({
      example: '2020-01-19',
      description: 'Employment start date of the employee at the time it was requested',
    }),
  ),
  endDate: t.Optional(
    t.Date({
      example: '2020-01-19',
      description: 'Employment end date of the employee at the time it was requested',
    }),
  ),
  payrollCalendarID: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Xero unique identifier for the payroll calendar of the employee',
    }),
  ),
  updatedDateUTC: t.Optional(
    t.Date({ description: 'UTC timestamp of last update to the employee' }),
  ),
  createdDateUTC: t.Optional(
    t.Date({ description: 'UTC timestamp when the employee was created in Xero' }),
  ),
  jobTitle: t.Optional(
    t.String({ example: 'General Manager', description: "Employee's job title" }),
  ),
  engagementType: t.Optional(
    t.String({ example: 'Permanent', description: 'Engagement type of the employee' }),
  ),
  fixedTermEndDate: t.Optional(
    t.Date({
      example: '2020-01-19',
      description: 'End date for an employee with a fixed-term engagement type',
    }),
  ),
})

export const EmployeesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  employees: t.Optional(t.Array(EmployeeSchema)),
})

export const EmployeeObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  employee: t.Optional(EmployeeSchema),
  problem: t.Optional(ProblemSchema),
})

export const EmploymentSchema = t.Object({
  payrollCalendarID: t.String({
    format: 'uuid',
    description: 'Xero unique identifier for the payroll calendar of the employee',
  }),
  payRunCalendarID: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Xero unique identifier for the payrun calendar for the employee (Deprecated in version 1.1.6)',
    }),
  ),
  startDate: t.Date({ description: 'Start date of the employment (YYYY-MM-DD)' }),
  engagementType: t.String({
    example: 'Permanent',
    description: 'Engagement type of the employee',
  }),
  fixedTermEndDate: t.Optional(
    t.Date({
      example: '2020-01-19',
      description: 'End date for an employee with a fixed-term engagement type',
    }),
  ),
})

export const EmploymentObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  employment: t.Optional(EmploymentSchema),
})

export const TaxCodeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Tax codes used for employee tax', default: undefined },
)

export const EmployeeTaxSchema = t.Object({
  irdNumber: t.Optional(t.String({ example: 111111111, description: 'The IRD Number.' })),
  taxCode: t.Optional(TaxCodeSchema),
  specialTaxRatePercentage: t.Optional(
    t.Number({ format: 'double', example: 17.5, description: 'Special tax rate percentage.' }),
  ),
  hasSpecialStudentLoanRate: t.Optional(
    t.Boolean({
      example: true,
      description: 'Does the employee have a special student loan rate?',
    }),
  ),
  specialStudentLoanRatePercentage: t.Optional(
    t.Number({
      format: 'double',
      example: 2,
      description: 'The employee student loan rate percentage.',
    }),
  ),
  isEligibleForKiwiSaver: t.Optional(
    t.Boolean({
      example: true,
      description:
        'The employee eligibility for KiwiSaver. Deprecated, replaced by kiwiSaverStatus. Omit this field from POST requests.',
      deprecated: true,
    }),
  ),
  esctRatePercentage: t.Optional(
    t.Number({
      format: 'double',
      example: 1,
      description: 'Employer superannuation contribution tax rate.',
    }),
  ),
  kiwiSaverContributions: t.Optional(
    t.UnionEnum(
      [
        'MakeContributions',
        'OptOut',
        'OnAContributionsHoliday',
        'OnASavingsSuspension',
        'NotCurrentlyAKiwiSaverMember',
      ],
      {
        example: 'MakeContributions',
        description:
          "Contribution Option which can be 'MakeContributions' 'OptOut', 'OnAContributionsHoliday', 'OnASavingsSuspension', 'NotCurrentlyAKiwiSaverMember' for employees without a KiwiSaver membership",
        default: undefined,
      },
    ),
  ),
  kiwiSaverStatus: t.Optional(
    t.UnionEnum(
      [
        'ActiveKiwiSaverMember',
        'AutomaticallyEnrolledIntoKiwiSaver',
        'EmployedForLessThan28Days',
        'NotRequiredToBeAutomaticallyEnrolled',
        'OptedIntoKiwiSaver',
        'NotEligibleForKiwiSaver',
      ],
      {
        example: 'ActiveKiwiSaverMember',
        description:
          'KiwiSaver eligibility. Required in POST requests for all tax codes except WT and NSW.',
        default: undefined,
      },
    ),
  ),
  kiwiSaverEmployeeContributionRatePercentage: t.Optional(
    t.Number({ format: 'double', example: 4, description: 'Employee Contribution percentage.' }),
  ),
  kiwiSaverEmployerContributionRatePercentage: t.Optional(
    t.Number({ format: 'double', example: 10, description: 'Employer Contribution percentage.' }),
  ),
  kiwiSaverEmployerSalarySacrificeContributionRatePercentage: t.Optional(
    t.Number({
      format: 'double',
      example: 2,
      description: 'Employer Contribution through Salary Sacrifice percentage.',
    }),
  ),
  kiwiSaverOptOutDate: t.Optional(
    t.Date({ example: '2020-06-01T00:00:00', description: 'Opt Out Date.' }),
  ),
  kiwiSaverContributionHolidayEndDate: t.Optional(
    t.Date({
      example: '2019-06-01T00:00:00',
      description: 'Contribution holiday expiry date or end date.',
    }),
  ),
  hasStudentLoanBalance: t.Optional(
    t.Boolean({
      example: false,
      description:
        'Does the employee have a remaining student loan balance? Set a remaining balance if you have received a letter from IR.',
    }),
  ),
  studentLoanBalance: t.Optional(
    t.Number({
      format: 'double',
      example: 30,
      description: "The employee's student loan balance shown on the letter from IR.",
    }),
  ),
  studentLoanAsAt: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00', description: 'The date of the letter from IR.' }),
  ),
  registeredForGST: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Is the employee registered for GST? Required in POST requests when taxCode is WT.',
    }),
  ),
})

export const EmployeeTaxObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  employeeTax: t.Optional(EmployeeTaxSchema),
})

export const EmployeeOpeningBalanceSchema = t.Object({
  periodEndDate: t.Optional(
    t.Date({ example: '2020-07-01T00:00:00', description: 'The opening balance period end date.' }),
  ),
  daysPaid: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The paid number of days.',
    }),
  ),
  unpaidWeeks: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of unpaid weeks.',
    }),
  ),
  grossEarnings: t.Optional(
    t.Number({ format: 'double', description: 'The gross earnings during the period.' }),
  ),
})

export const EmployeeOpeningBalancesObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  openingBalances: t.Optional(t.Array(EmployeeOpeningBalanceSchema)),
})

export const EmployeeOpeningBalancesSchema = t.Array(EmployeeOpeningBalanceSchema)

export const LeavePeriodSchema = t.Object({
  periodStartDate: t.Optional(t.Date({ description: 'The Pay Period Start Date (YYYY-MM-DD)' })),
  periodEndDate: t.Optional(t.Date({ description: 'The Pay Period End Date (YYYY-MM-DD)' })),
  numberOfUnits: t.Optional(
    t.Number({ format: 'double', description: 'The Number of Units for the leave' }),
  ),
  numberOfUnitsTaken: t.Optional(
    t.Number({ format: 'double', description: 'The number of units taken for the leave' }),
  ),
  typeOfUnits: t.Optional(t.String({ description: 'The type of units paid for the leave' })),
  typeOfUnitsTaken: t.Optional(t.String({ description: 'The type of units taken for the leave' })),
  periodStatus: t.Optional(
    t.UnionEnum(['Approved', 'Completed', 'Estimated'], {
      description: 'Status of leave',
      default: undefined,
    }),
  ),
})

export const EmployeeLeaveSchema = t.Object({
  leaveID: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for LeaveType' }),
  ),
  leaveTypeID: t.String({ format: 'uuid', description: 'The Xero identifier for LeaveType' }),
  description: t.String({ description: 'The description of the leave  (max length = 50)' }),
  startDate: t.Date({ description: 'Start date of the leave (YYYY-MM-DD)' }),
  endDate: t.Date({ description: 'End date of the leave (YYYY-MM-DD)' }),
  periods: t.Optional(
    t.Array(LeavePeriodSchema, {
      description:
        'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
    }),
  ),
  updatedDateUTC: t.Optional(
    t.Date({ description: 'UTC timestamp of last update to the leave type note' }),
  ),
})

export const EmployeeLeavesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  leave: t.Optional(t.Array(EmployeeLeaveSchema)),
})

export const EmployeeLeaveObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  leave: t.Optional(EmployeeLeaveSchema),
})

export const LeavePeriodsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  periods: t.Optional(t.Array(LeavePeriodSchema)),
})

export const EmployeeLeaveBalanceSchema = t.Object({
  name: t.Optional(t.String({ example: 'Holiday', description: 'Name of the leave type.' })),
  leaveTypeID: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for leave type' }),
  ),
  balance: t.Optional(
    t.Number({
      format: 'double',
      description: 'The employees current balance for the corresponding leave type.',
    }),
  ),
  typeOfUnits: t.Optional(
    t.String({ example: 'hours', description: 'The type of the units of the leave.' }),
  ),
})

export const EmployeeLeaveBalancesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  leaveBalances: t.Optional(t.Array(EmployeeLeaveBalanceSchema)),
})

export const EmployeeStatutoryLeaveBalanceSchema = t.Object({
  leaveType: t.Optional(
    t.UnionEnum(['Sick', 'Adoption', 'Maternity', 'Paternity', 'Sharedparental'], {
      description: 'The type of statutory leave',
      default: undefined,
    }),
  ),
  balanceRemaining: t.Optional(
    t.Number({
      format: 'double',
      description: 'The balance remaining for the corresponding leave type as of specified date.',
    }),
  ),
  units: t.Optional(t.Literal('Hours', { description: 'The units will be "Hours"' })),
})

export const EmployeeStatutoryLeaveBalanceObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  leaveBalance: t.Optional(EmployeeStatutoryLeaveBalanceSchema),
})

export const EmployeeStatutoryLeaveSummarySchema = t.Object({
  statutoryLeaveID: t.Optional(
    t.String({ format: 'uuid', description: 'The unique identifier (guid) of a statutory leave.' }),
  ),
  employeeID: t.Optional(
    t.String({ format: 'uuid', description: 'The unique identifier (guid) of the employee' }),
  ),
  type: t.Optional(
    t.UnionEnum(['Sick', 'Adoption', 'Maternity', 'Paternity', 'Sharedparental'], {
      description: 'The category of statutory leave',
      default: undefined,
    }),
  ),
  startDate: t.Optional(t.Date({ description: 'The date when the leave starts' })),
  endDate: t.Optional(t.Date({ description: 'The date when the leave ends' })),
  isEntitled: t.Optional(
    t.Boolean({ description: 'Whether the leave was entitled to receive payment' }),
  ),
  status: t.Optional(
    t.UnionEnum(['Pending', 'In-Progress', 'Completed'], {
      description: 'The status of the leave',
      default: undefined,
    }),
  ),
})

export const EmployeeStatutoryLeavesSummariesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  statutoryLeaves: t.Optional(t.Array(EmployeeStatutoryLeaveSummarySchema)),
})

export const EmployeeStatutorySickLeaveSchema = t.Object({
  statutoryLeaveID: t.Optional(
    t.String({ format: 'uuid', description: 'The unique identifier (guid) of a statutory leave' }),
  ),
  employeeID: t.String({
    format: 'uuid',
    description: 'The unique identifier (guid) of the employee',
  }),
  leaveTypeID: t.String({
    format: 'uuid',
    description:
      'The unique identifier (guid) of the "Statutory Sick Leave (non-pensionable)" pay item',
  }),
  startDate: t.Date({ description: 'The date when the leave starts' }),
  endDate: t.Date({ description: 'The date when the leave ends' }),
  type: t.Optional(t.String({ example: 'Sick', description: 'the type of statutory leave' })),
  status: t.Optional(t.String({ example: 'Pending', description: 'the type of statutory leave' })),
  workPattern: t.Array(t.String(), {
    description:
      'The days of the work week the employee is scheduled to work at the time the leave is taken',
  }),
  isPregnancyRelated: t.Boolean({ description: 'Whether the sick leave was pregnancy related' }),
  sufficientNotice: t.Boolean({
    description:
      'Whether the employee provided sufficient notice and documentation as required by the employer supporting the sick leave request',
  }),
  isEntitled: t.Optional(
    t.Boolean({ description: 'Whether the leave was entitled to receive payment' }),
  ),
  entitlementWeeksRequested: t.Optional(
    t.Number({ format: 'double', description: 'The amount of requested time (in weeks)' }),
  ),
  entitlementWeeksQualified: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The amount of statutory sick leave time off (in weeks) that is available to take at the time the leave was requested',
    }),
  ),
  entitlementWeeksRemaining: t.Optional(
    t.Number({
      format: 'double',
      description:
        'A calculated amount of time (in weeks) that remains for the statutory sick leave period',
    }),
  ),
  overlapsWithOtherLeave: t.Optional(
    t.Boolean({
      description:
        "Whether another leave (Paternity, Shared Parental specifically) occurs during the requested leave's period. While this is allowed it could affect payment amounts",
    }),
  ),
  entitlementFailureReasons: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'UnableToCalculateAwe',
          'AweLowerThanLel',
          'NotQualifiedInPreviousPiw',
          'ExceededMaximumEntitlementWeeksOfSsp',
          'ExceededMaximumDurationOfPiw',
          'SufficientNoticeNotGiven',
        ],
        { default: undefined },
      ),
      {
        description:
          'If the leave requested was considered "not entitled", the reasons why are listed here.',
      },
    ),
  ),
})

export const EmployeeStatutorySickLeavesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  statutorySickLeave: t.Optional(t.Array(EmployeeStatutorySickLeaveSchema)),
})

export const EmployeeStatutorySickLeaveObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  statutorySickLeave: t.Optional(EmployeeStatutorySickLeaveSchema),
})

export const EmployeeLeaveTypeSchema = t.Object({
  leaveTypeID: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for leave type' }),
  ),
  scheduleOfAccrual: t.Optional(
    t.UnionEnum(
      ['AnnuallyAfter6Months', 'OnAnniversaryDate', 'PercentageOfGrossEarnings', 'NoAccruals'],
      { description: 'The schedule of accrual', default: undefined },
    ),
  ),
  unitsAccruedAnnually: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The number of units accrued for the leave annually. This is 0 when the ScheduleOfAccrual chosen is "NoAccruals"',
    }),
  ),
  typeOfUnitsToAccrue: t.Optional(
    t.String({ description: 'The type of units accrued for the leave annually' }),
  ),
  maximumToAccrue: t.Optional(
    t.Number({
      format: 'double',
      description: 'The maximum number of units that can be accrued for the leave',
    }),
  ),
  openingBalance: t.Optional(
    t.Number({
      format: 'double',
      description: 'The initial number of units assigned when the leave was added to the employee',
    }),
  ),
  openingBalanceTypeOfUnits: t.Optional(
    t.String({ description: 'The type of units for the opening balance' }),
  ),
  rateAccruedHourly: t.Optional(
    t.Number({ format: 'double', description: 'not supported in Payroll NZ' }),
  ),
  percentageOfGrossEarnings: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Specific for scheduleOfAccrual having percentage of gross earnings. Identifies how much percentage of gross earnings is accrued per pay period.',
    }),
  ),
  includeHolidayPayEveryPay: t.Optional(
    t.Boolean({
      description:
        'Specific to Holiday pay. Flag determining if pay for leave type is added on each pay run.',
    }),
  ),
  showAnnualLeaveInAdvance: t.Optional(
    t.Boolean({
      description:
        'Specific to Annual Leave. Flag to include leave available to take in advance in the balance in the payslip',
    }),
  ),
  annualLeaveTotalAmountPaid: t.Optional(
    t.Number({
      format: 'double',
      description: 'Specific to Annual Leave. Annual leave balance in dollars',
    }),
  ),
  scheduleOfAccrualDate: t.Optional(
    t.Date({
      example: '2020-01-19',
      description: 'The date when an employee becomes entitled to their accrual.',
    }),
  ),
})

export const EmployeeLeaveTypesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  leaveTypes: t.Optional(t.Array(EmployeeLeaveTypeSchema)),
})

export const EmployeeLeaveSetupSchema = t.Object({
  includeHolidayPay: t.Optional(
    t.Boolean({
      example: false,
      description: 'Identifier if holiday pay will be included in each payslip',
    }),
  ),
  holidayPayOpeningBalance: t.Optional(
    t.Number({
      format: 'double',
      example: 10.5,
      description:
        'Initial holiday pay balance. A percentage — usually 8% — of gross earnings since their last work anniversary.',
    }),
  ),
  annualLeaveOpeningBalance: t.Optional(
    t.Number({
      format: 'double',
      example: 25.89,
      description:
        'Initial annual leave balance. The balance at their last anniversary, less any leave taken since then and excluding accrued annual leave.',
    }),
  ),
  negativeAnnualLeaveBalancePaidAmount: t.Optional(
    t.Number({
      format: 'double',
      example: 10,
      description: 'The dollar value of annual leave opening balance if negative.',
    }),
  ),
  SickLeaveToAccrueAnnually: t.Optional(
    t.Number({
      format: 'double',
      example: 100.5,
      description:
        'Number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
    }),
  ),
  SickLeaveMaximumToAccrue: t.Optional(
    t.Number({
      format: 'double',
      example: 200.5,
      description:
        'Maximum number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
    }),
  ),
  sickLeaveOpeningBalance: t.Optional(
    t.Number({
      format: 'double',
      example: 10.5,
      description:
        "Initial sick leave balance. This will be positive unless they've taken sick leave in advance",
    }),
  ),
  SickLeaveScheduleOfAccrual: t.Optional(
    t.String({
      example: 'OnAnniversaryDate',
      description: 'Set Schedule of Accrual Type for Sick Leave',
    }),
  ),
  SickLeaveAnniversaryDate: t.Optional(
    t.Date({
      example: '2020-01-19',
      description:
        'If Sick Leave Schedule of Accrual is "OnAnniversaryDate", this is the date when entitled to Sick Leave. When null the Employee\'s start date is used as the anniversary date',
    }),
  ),
  AnnualLeaveAnniversaryDate: t.Optional(
    t.Date({
      example: '2020-01-19',
      description:
        "The first date the employee will accrue Annual Leave. When null the Employee's start date is used as the anniversary date",
    }),
  ),
})

export const EmployeeLeaveSetupObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  leaveSetup: t.Optional(EmployeeLeaveSetupSchema),
})

export const EmployeeLeaveTypeObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  leaveType: t.Optional(EmployeeLeaveTypeSchema),
})

export const EarningsTemplateSchema = t.Object({
  payTemplateEarningID: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for the earnings template' }),
  ),
  ratePerUnit: t.Optional(t.Number({ format: 'double', description: 'The rate per unit' })),
  numberOfUnits: t.Optional(t.Number({ format: 'double', description: 'The rate per unit' })),
  fixedAmount: t.Optional(
    t.Number({ format: 'double', description: 'The fixed amount per period' }),
  ),
  earningsRateID: t.Optional(
    t.String({ format: 'uuid', description: 'The corresponding earnings rate identifier' }),
  ),
  name: t.Optional(t.String({ description: 'The read-only name of the Earning Template.' })),
})

export const EarningsTemplatesSchema = t.Array(EarningsTemplateSchema)

export const EmployeePayTemplateSchema = t.Object({
  employeeID: t.Optional(
    t.String({ format: 'uuid', description: 'Unique identifier for the employee' }),
  ),
  earningTemplates: EarningsTemplatesSchema,
})

export const EmployeePayTemplateObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  payTemplate: t.Optional(EmployeePayTemplateSchema),
})

export const EmployeePayTemplatesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  payTemplate: t.Optional(EmployeePayTemplateSchema),
})

export const EmployeeEarningsTemplatesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  earningTemplates: t.Optional(t.Array(EarningsTemplateSchema)),
})

export const EarningsTemplateObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  earningTemplate: t.Optional(EarningsTemplateSchema),
})

export const BenefitSchema = t.Object({
  id: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for superannuation' }),
  ),
  name: t.String({ description: 'Name of the superannuations' }),
  category: t.UnionEnum(['KiwiSaver', 'ComplyingFund', 'Other'], {
    description: 'Superannuations Category type',
    default: undefined,
  }),
  liabilityAccountId: t.String({
    format: 'uuid',
    description: 'Xero identifier for Liability Account',
  }),
  expenseAccountId: t.String({
    format: 'uuid',
    description: 'Xero identifier for Expense Account',
  }),
  calculationTypeNZ: t.Optional(
    t.UnionEnum(['FixedAmount', 'PercentageOfTaxableEarnings'], {
      description:
        'Calculation Type of the superannuation either FixedAmount or PercentageOfTaxableEarnings',
      default: undefined,
    }),
  ),
  standardAmount: t.Optional(
    t.Number({ format: 'double', description: 'Standard amount of the superannuation' }),
  ),
  percentage: t.Optional(
    t.Number({
      format: 'double',
      description: 'Percentage of Taxable Earnings of the superannuation',
    }),
  ),
  companyMax: t.Optional(
    t.Number({ format: 'double', description: 'Company Maximum amount of the superannuation' }),
  ),
  currentRecord: t.Optional(t.Boolean({ description: 'Identifier of a record is active or not.' })),
})

export const SuperannuationsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  benefits: t.Optional(t.Array(BenefitSchema)),
})

export const SuperannuationObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  benefit: t.Optional(BenefitSchema),
})

export const DeductionSchema = t.Object({
  deductionId: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for Deduction' }),
  ),
  deductionName: t.String({ description: 'Name of the deduction' }),
  deductionCategory: t.UnionEnum(
    ['PayrollGiving', 'KiwiSaverVoluntaryContributions', 'Superannuation', 'NzOther'],
    { description: 'Deduction Category type', default: undefined },
  ),
  liabilityAccountId: t.String({
    format: 'uuid',
    description: 'Xero identifier for Liability Account',
  }),
  currentRecord: t.Optional(t.Boolean({ description: 'Identifier of a record is active or not.' })),
  standardAmount: t.Optional(
    t.Number({ format: 'double', description: 'Standard amount of the deduction.' }),
  ),
})

export const DeductionsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  deductions: t.Optional(t.Array(DeductionSchema)),
})

export const DeductionObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  deduction: t.Optional(DeductionSchema),
})

export const StatutoryDeductionCategorySchema = t.UnionEnum(
  [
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
  ],
  { description: 'Statutory Deduction Category', default: undefined },
)

export const StatutoryDeductionSchema = t.Object({
  id: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for earnings order' }),
  ),
  name: t.Optional(t.String({ description: 'Name of the earnings order' })),
  statutoryDeductionCategory: t.Optional(StatutoryDeductionCategorySchema),
  liabilityAccountId: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for Liability Account' }),
  ),
  currentRecord: t.Optional(t.Boolean({ description: 'Identifier of a record is active or not.' })),
})

export const StatutoryDeductionsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  statutoryDeductions: t.Optional(t.Array(StatutoryDeductionSchema)),
})

export const StatutoryDeductionObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  statutoryDeduction: t.Optional(StatutoryDeductionSchema),
})

export const EarningsOrderSchema = t.Object({
  id: t.Optional(
    t.String({ format: 'uuid', description: 'Xero unique identifier for an earning rate' }),
  ),
  name: t.String({ description: 'Name of the earning order' }),
  statutoryDeductionCategory: t.Optional(StatutoryDeductionCategorySchema),
  liabilityAccountId: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for Liability Account' }),
  ),
  currentRecord: t.Optional(
    t.Boolean({ description: 'Identifier of a record is active or not.', default: true }),
  ),
})

export const EarningsOrdersSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  statutoryDeductions: t.Optional(t.Array(EarningsOrderSchema)),
})

export const EarningsOrderObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  statutoryDeduction: t.Optional(EarningsOrderSchema),
})

export const EarningsRateSchema = t.Object({
  earningsRateID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero unique identifier for an earning rate' }),
  ),
  name: t.String({ description: 'Name of the earning rate' }),
  earningsType: t.UnionEnum(
    [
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
    ],
    {
      description: 'Indicates how an employee will be paid when taking this type of earning',
      default: undefined,
    },
  ),
  rateType: t.UnionEnum(['RatePerUnit', 'MultipleOfOrdinaryEarningsRate', 'FixedAmount'], {
    description: 'Indicates the type of the earning rate',
    default: undefined,
  }),
  typeOfUnits: t.String({ description: 'The type of units used to record earnings' }),
  currentRecord: t.Optional(
    t.Boolean({ description: 'Indicates whether an earning type is active' }),
  ),
  expenseAccountID: t.String({
    format: 'uuid',
    description: 'The account that will be used for the earnings rate',
  }),
  ratePerUnit: t.Optional(
    t.Number({
      format: 'double',
      description: 'Default rate per unit (optional). Only applicable if RateType is RatePerUnit',
    }),
  ),
  multipleOfOrdinaryEarningsRate: t.Optional(
    t.Number({
      format: 'double',
      description:
        'This is the multiplier used to calculate the rate per unit, based on the employee’s ordinary earnings rate. For example, for time and a half enter 1.5. Only applicable if RateType is MultipleOfOrdinaryEarningsRate',
    }),
  ),
  fixedAmount: t.Optional(
    t.Number({
      format: 'double',
      description: 'Optional Fixed Rate Amount. Applicable for FixedAmount Rate',
    }),
  ),
})

export const EarningsRatesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  earningsRates: t.Optional(t.Array(EarningsRateSchema)),
})

export const EarningsRateObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  earningsRate: t.Optional(EarningsRateSchema),
})

export const LeaveTypeSchema = t.Object({
  leaveTypeID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero unique identifier for the leave type' }),
  ),
  name: t.String({ description: 'Name of the leave type' }),
  isPaidLeave: t.Boolean({
    description: 'Indicate that an employee will be paid when taking this type of leave',
  }),
  showOnPayslip: t.Boolean({
    description:
      'Indicate that a balance for this leave type to be shown on the employee’s payslips',
  }),
  updatedDateUTC: t.Optional(
    t.Date({ description: 'UTC timestamp of last update to the leave type note' }),
  ),
  isActive: t.Optional(t.Boolean({ description: 'Shows whether the leave type is active or not' })),
  typeOfUnits: t.Optional(
    t.String({ description: 'The type of units to be paid for the leave type' }),
  ),
  typeOfUnitsToAccrue: t.Optional(
    t.String({ description: 'The type of units to be accrued for the leave type' }),
  ),
})

export const LeaveTypesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  leaveTypes: t.Optional(t.Array(LeaveTypeSchema)),
})

export const LeaveTypeObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  leaveType: t.Optional(LeaveTypeSchema),
})

export const ReimbursementSchema = t.Object({
  reimbursementID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero unique identifier for a reimbursement' }),
  ),
  name: t.String({ description: 'Name of the reimbursement' }),
  accountID: t.String({
    format: 'uuid',
    description: 'Xero unique identifier for the account used for the reimbursement',
  }),
  currentRecord: t.Optional(
    t.Boolean({ description: 'Indicates that whether the reimbursement is active' }),
  ),
  reimbursementCategory: t.Optional(
    t.UnionEnum(['GST', 'NoGST', 'GSTInclusive'], {
      description: 'See Reimbursement Categories',
      default: undefined,
    }),
  ),
  calculationType: t.Optional(
    t.UnionEnum(['Unknown', 'FixedAmount', 'RatePerUnit'], {
      description: 'See Calculation Types',
      default: undefined,
    }),
  ),
  standardAmount: t.Optional(
    t.String({
      description: 'Optional Fixed Rate Amount. Applicable when calculation type is Fixed Amount',
    }),
  ),
  standardTypeOfUnits: t.Optional(
    t.UnionEnum(['Hours', 'km'], {
      description: 'Optional Type Of Units. Applicable when calculation type is Rate Per Unit',
      default: undefined,
    }),
  ),
  standardRatePerUnit: t.Optional(
    t.Number({
      format: 'double',
      description: 'Optional Rate Per Unit. Applicable when calculation type is Rate Per Unit',
    }),
  ),
})

export const ReimbursementsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  reimbursements: t.Optional(t.Array(ReimbursementSchema)),
})

export const ReimbursementObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  reimbursement: t.Optional(ReimbursementSchema),
})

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
    t.UnionEnum(['Draft', 'Approved', 'Completed', 'Requested'], {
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

export const CalendarTypeSchema = t.UnionEnum(
  ['Weekly', 'Fortnightly', 'FourWeekly', 'Monthly', 'Annual', 'Quarterly', 'TwiceMonthly'],
  { description: 'Calendar type of the pay run', default: undefined },
)

export const PayRunCalendarSchema = t.Object({
  payrollCalendarID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero unique identifier for the payroll calendar' }),
  ),
  name: t.String({ description: 'Name of the calendar' }),
  calendarType: CalendarTypeSchema,
  periodStartDate: t.Date({ description: 'Period start date of the calendar' }),
  periodEndDate: t.Optional(t.Date({ description: 'Period end date of the calendar' })),
  paymentDate: t.Date({ description: 'Payment date of the calendar' }),
  updatedDateUTC: t.Optional(
    t.Date({ description: 'UTC timestamp of the last update to the pay run calendar' }),
  ),
})

export const PayRunCalendarsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  payRunCalendars: t.Optional(t.Array(PayRunCalendarSchema)),
})

export const PayRunCalendarObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  payRunCalendar: t.Optional(PayRunCalendarSchema),
})

export const BankAccountSchema = t.Object({
  accountName: t.String({ description: 'Bank account name (max length = 32)' }),
  accountNumber: t.String({ description: 'Bank account number (digits only; max length = 8)' }),
  sortCode: t.String({ description: 'Bank account sort code (6 digits)' }),
  particulars: t.Optional(t.String({ description: 'Particulars that appear on the statement.' })),
  code: t.Optional(
    t.String({ description: 'Code of a transaction that appear on the statement.' }),
  ),
  dollarAmount: t.Optional(
    t.Number({ format: 'double', description: 'Dollar amount of a transaction.' }),
  ),
  reference: t.Optional(
    t.String({
      description: 'Statement Text/reference for a transaction that appear on the statement.',
    }),
  ),
  calculationType: t.Optional(
    t.UnionEnum(['FixedAmount', 'Balance'], {
      description: "Calculation type for the transaction can be 'Fixed Amount' or 'Balance'",
      default: undefined,
    }),
  ),
})

export const PaymentMethodSchema = t.Object({
  paymentMethod: t.Optional(
    t.UnionEnum(['Cheque', 'Electronically', 'Manual'], {
      description: 'The payment method code',
      default: undefined,
    }),
  ),
  bankAccounts: t.Optional(t.Array(BankAccountSchema)),
})

export const PaymentMethodObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  paymentMethod: t.Optional(PaymentMethodSchema),
})

export const SalaryAndWageSchema = t.Object({
  salaryAndWagesID: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Xero unique identifier for a salary and wages record',
    }),
  ),
  earningsRateID: t.String({
    format: 'uuid',
    description: 'Xero unique identifier for an earnings rate',
  }),
  numberOfUnitsPerWeek: t.Number({
    format: 'double',
    description: 'The Number of Units per week for the corresponding salary and wages',
  }),
  ratePerUnit: t.Optional(
    t.Number({
      format: 'double',
      description: 'The rate of each unit for the corresponding salary and wages',
    }),
  ),
  numberOfUnitsPerDay: t.Number({
    format: 'double',
    description: 'The Number of Units per day for the corresponding salary and wages',
  }),
  daysPerWeek: t.Optional(
    t.Number({ format: 'double', description: 'The days per week for the salary.' }),
  ),
  effectiveFrom: t.Date({
    description: 'The effective date of the corresponding salary and wages',
  }),
  annualSalary: t.Number({ format: 'double', description: 'The annual salary' }),
  status: t.UnionEnum(['Active', 'Pending', 'History'], {
    description: 'The current status of the corresponding salary and wages',
    default: undefined,
  }),
  paymentType: t.UnionEnum(['Salary', 'Hourly'], {
    description: 'The type of the payment of the corresponding salary and wages',
    default: undefined,
  }),
  workPatternType: t.Optional(
    t.UnionEnum(['DaysAndHours', 'RegularWeek'], {
      description: 'The type of the Working Pattern of the corresponding salary and wages',
      default: undefined,
    }),
  ),
})

export const SalaryAndWagesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  salaryAndWages: t.Optional(t.Array(SalaryAndWageSchema)),
})

export const SalaryAndWageObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  salaryAndWages: t.Optional(SalaryAndWageSchema),
})

export const EarningsLineSchema = t.Object({
  earningsLineID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll earnings line' }),
  ),
  earningsRateID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll earnings rate' }),
  ),
  displayName: t.Optional(t.String({ description: 'name of earnings rate for display in UI' })),
  ratePerUnit: t.Optional(
    t.Number({ format: 'double', description: 'Rate per unit for earnings line' }),
  ),
  numberOfUnits: t.Optional(
    t.Number({ format: 'double', description: 'Earnings number of units' }),
  ),
  fixedAmount: t.Optional(
    t.Number({
      format: 'double',
      description: 'Earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
    }),
  ),
  amount: t.Optional(
    t.Number({ format: 'double', description: 'The amount of the earnings line.' }),
  ),
  isLinkedToTimesheet: t.Optional(
    t.Boolean({
      description:
        'Identifies if the earnings is taken from the timesheet. False for earnings line',
    }),
  ),
  isAverageDailyPayRate: t.Optional(
    t.Boolean({ description: 'Identifies if the earnings is using an average daily pay rate' }),
  ),
  isSystemGenerated: t.Optional(
    t.Boolean({
      description: 'Flag to identify whether the earnings line is system generated or not.',
    }),
  ),
})

export const EarningsLinesSchema = t.Array(EarningsLineSchema)

export const LeaveEarningsLineSchema = t.Object({
  earningsLineID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll earnings line' }),
  ),
  earningsRateID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll leave earnings rate' }),
  ),
  displayName: t.Optional(t.String({ description: 'name of earnings rate for display in UI' })),
  ratePerUnit: t.Optional(
    t.Number({ format: 'double', description: 'Rate per unit for leave earnings line' }),
  ),
  numberOfUnits: t.Optional(
    t.Number({ format: 'double', description: 'Leave earnings number of units' }),
  ),
  fixedAmount: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Leave earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
    }),
  ),
  amount: t.Optional(
    t.Number({ format: 'double', description: 'The amount of the earnings line.' }),
  ),
  isLinkedToTimesheet: t.Optional(
    t.Boolean({
      description:
        'Identifies if the leave earnings is taken from the timesheet. False for leave earnings line',
    }),
  ),
  isAverageDailyPayRate: t.Optional(
    t.Boolean({ description: 'Identifies if the earnings is using an average daily pay rate' }),
  ),
  isSystemGenerated: t.Optional(
    t.Boolean({
      description: 'Flag to identify whether the earnings line is system generated or not.',
    }),
  ),
})

export const LeaveEarningsLinesSchema = t.Array(LeaveEarningsLineSchema)

export const TimesheetEarningsLineSchema = t.Object({
  earningsLineID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll earnings line' }),
  ),
  earningsRateID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll leave earnings rate' }),
  ),
  displayName: t.Optional(t.String({ description: 'name of earnings rate for display in UI' })),
  ratePerUnit: t.Optional(
    t.Number({ format: 'double', description: 'Rate per unit for leave earnings line' }),
  ),
  numberOfUnits: t.Optional(
    t.Number({ format: 'double', description: 'Leave earnings number of units' }),
  ),
  fixedAmount: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Leave earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
    }),
  ),
  amount: t.Optional(
    t.Number({ format: 'double', description: 'The amount of the earnings line.' }),
  ),
  isLinkedToTimesheet: t.Optional(
    t.Boolean({
      description:
        'Identifies if the leave earnings is taken from the timesheet. False for leave earnings line',
    }),
  ),
  isAverageDailyPayRate: t.Optional(
    t.Boolean({ description: 'Identifies if the earnings is using an average daily pay rate' }),
  ),
  isSystemGenerated: t.Optional(
    t.Boolean({
      description: 'Flag to identify whether the earnings line is system generated or not.',
    }),
  ),
})

export const TimesheetEarningsLinesSchema = t.Array(TimesheetEarningsLineSchema)

export const DeductionLineSchema = t.Object({
  deductionTypeID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll deduction' }),
  ),
  displayName: t.Optional(t.String({ description: 'name of earnings rate for display in UI' })),
  amount: t.Optional(
    t.Number({ format: 'double', description: 'The amount of the deduction line' }),
  ),
  subjectToTax: t.Optional(
    t.Boolean({ description: 'Identifies if the deduction is subject to tax' }),
  ),
  percentage: t.Optional(t.Number({ format: 'double', description: 'Deduction rate percentage' })),
})

export const DeductionLinesSchema = t.Array(DeductionLineSchema)

export const ReimbursementLineSchema = t.Object({
  reimbursementTypeID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll reimbursement' }),
  ),
  description: t.Optional(t.String({ description: 'Reimbursement line description' })),
  amount: t.Optional(t.Number({ format: 'double', description: 'Reimbursement amount' })),
  ratePerUnit: t.Optional(
    t.Number({ format: 'double', description: 'Rate per unit for leave earnings line' }),
  ),
  numberOfUnits: t.Optional(
    t.Number({ format: 'double', description: 'Leave earnings number of units' }),
  ),
})

export const ReimbursementLinesSchema = t.Array(ReimbursementLineSchema)

export const LeaveAccrualLineSchema = t.Object({
  leaveTypeID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for the Leave type' }),
  ),
  numberOfUnits: t.Optional(
    t.Number({ format: 'double', description: 'Leave accrual number of units' }),
  ),
})

export const LeaveAccrualLinesSchema = t.Array(LeaveAccrualLineSchema)

export const SuperannuationLineSchema = t.Object({
  superannuationTypeID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll superannuation type' }),
  ),
  displayName: t.Optional(t.String({ description: 'Benefit display name' })),
  amount: t.Optional(
    t.Number({ format: 'double', description: 'The amount of the superannuation line' }),
  ),
  fixedAmount: t.Optional(
    t.Number({ format: 'double', description: 'Superannuation fixed amount' }),
  ),
  percentage: t.Optional(
    t.Number({ format: 'double', description: 'Superannuation rate percentage' }),
  ),
  manualAdjustment: t.Optional(t.Boolean({ description: 'manual adjustment made' })),
})

export const SuperannuationLinesSchema = t.Array(SuperannuationLineSchema)

export const PaymentLineSchema = t.Object({
  paymentLineID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll payment line' }),
  ),
  amount: t.Optional(t.Number({ format: 'double', description: 'The amount of the payment line' })),
  accountNumber: t.Optional(t.String({ description: 'The account number' })),
  sortCode: t.Optional(t.String({ description: 'The account sort code' })),
  accountName: t.Optional(t.String({ description: 'The account name' })),
})

export const PaymentLinesSchema = t.Array(PaymentLineSchema)

export const TaxLineSchema = t.Object({
  taxLineID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll tax line' }),
  ),
  description: t.Optional(t.String({ description: 'Tax line description' })),
  amount: t.Optional(t.Number({ format: 'double', description: 'The amount of the tax line' })),
  globalTaxTypeID: t.Optional(t.String({ description: 'Tax type ID' })),
  manualAdjustment: t.Optional(
    t.Boolean({ description: 'Identifies if the tax line is a manual adjustment' }),
  ),
})

export const TaxLinesSchema = t.Array(TaxLineSchema)

export const StatutoryDeductionLineSchema = t.Object({
  statutoryDeductionTypeID: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Xero identifier for payroll statutory deduction type',
    }),
  ),
  amount: t.Optional(
    t.Number({ format: 'double', description: 'The amount of the statutory deduction line' }),
  ),
  fixedAmount: t.Optional(t.Number({ format: 'double', description: 'Fixed Amount' })),
  manualAdjustment: t.Optional(
    t.Boolean({ description: 'Identifies if the tax line is a manual adjustment' }),
  ),
})

export const StatutoryDeductionLinesSchema = t.Array(StatutoryDeductionLineSchema)

export const TaxSettingsSchema = t.Object({
  periodUnits: t.Optional(
    t.Number({ format: 'double', description: 'The number of units for the period type' }),
  ),
  periodType: t.Optional(
    t.UnionEnum(['weeks', 'months'], {
      example: 'weeks',
      description: 'The type of period ("weeks" or "months")',
      default: undefined,
    }),
  ),
  taxCode: t.Optional(TaxCodeSchema),
  specialTaxRate: t.Optional(t.String({ description: 'Tax rate for STC and WT' })),
  lumpSumTaxCode: t.Optional(t.String({ description: 'Tax code for a lump sum amount' })),
  lumpSumAmount: t.Optional(t.String({ description: 'The total of the lump sum amount' })),
})

export const GrossEarningsHistorySchema = t.Object({
  daysPaid: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of days the employee worked in the pay period (0 - 365)',
    }),
  ),
  unpaidWeeks: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: "Number of full weeks the employee didn't work in the pay period (0 - 52)",
    }),
  ),
})

export const PaySlipSchema = t.Object({
  paySlipID: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for a PaySlip' }),
  ),
  employeeID: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for payroll employee' }),
  ),
  payRunID: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for the associated payrun' }),
  ),
  lastEdited: t.Optional(t.Date({ description: 'The date payslip was last updated' })),
  firstName: t.Optional(t.String({ description: 'Employee first name' })),
  lastName: t.Optional(t.String({ description: 'Employee last name' })),
  totalEarnings: t.Optional(
    t.Number({
      format: 'double',
      description: 'Total earnings before any deductions. Same as gross earnings for NZ.',
    }),
  ),
  grossEarnings: t.Optional(
    t.Number({
      format: 'double',
      description: 'Total earnings before any deductions. Same as total earnings for NZ.',
    }),
  ),
  totalPay: t.Optional(t.Number({ format: 'double', description: 'The employee net pay' })),
  totalEmployerTaxes: t.Optional(
    t.Number({ format: 'double', description: "The employer's tax obligation" }),
  ),
  totalEmployeeTaxes: t.Optional(
    t.Number({
      format: 'double',
      description: "The part of an employee's earnings that is deducted for tax purposes",
    }),
  ),
  totalDeductions: t.Optional(
    t.Number({
      format: 'double',
      description: "Total amount subtracted from an employee's earnings to reach total pay",
    }),
  ),
  totalReimbursements: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
    }),
  ),
  totalStatutoryDeductions: t.Optional(
    t.Number({
      format: 'double',
      description: "Total amounts required by law to subtract from the employee's earnings",
    }),
  ),
  totalSuperannuation: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
    }),
  ),
  bacsHash: t.Optional(t.String({ description: 'BACS Service User Number' })),
  paymentMethod: t.Optional(
    t.UnionEnum(['Cheque', 'Electronically', 'Manual'], {
      description: 'The payment method code',
      default: undefined,
    }),
  ),
  earningsLines: t.Optional(EarningsLinesSchema),
  leaveEarningsLines: t.Optional(LeaveEarningsLinesSchema),
  timesheetEarningsLines: t.Optional(TimesheetEarningsLinesSchema),
  deductionLines: t.Optional(DeductionLinesSchema),
  reimbursementLines: t.Optional(ReimbursementLinesSchema),
  leaveAccrualLines: t.Optional(LeaveAccrualLinesSchema),
  superannuationLines: t.Optional(SuperannuationLinesSchema),
  paymentLines: t.Optional(PaymentLinesSchema),
  employeeTaxLines: t.Optional(TaxLinesSchema),
  employerTaxLines: t.Optional(TaxLinesSchema),
  statutoryDeductionLines: t.Optional(StatutoryDeductionLinesSchema),
  taxSettings: t.Optional(TaxSettingsSchema),
  grossEarningsHistory: t.Optional(GrossEarningsHistorySchema),
})

export const PayRunSchema = t.Object({
  payRunID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero unique identifier for the pay run' }),
  ),
  payrollCalendarID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero unique identifier for the payroll calendar' }),
  ),
  periodStartDate: t.Optional(t.Date({ description: 'Period start date of the payroll calendar' })),
  periodEndDate: t.Optional(t.Date({ description: 'Period end date of the payroll calendar' })),
  paymentDate: t.Optional(t.Date({ description: 'Payment date of the pay run' })),
  totalCost: t.Optional(t.Number({ format: 'double', description: 'Total cost of the pay run' })),
  totalPay: t.Optional(t.Number({ format: 'double', description: 'Total pay of the pay run' })),
  payRunStatus: t.Optional(
    t.UnionEnum(['Draft', 'Posted'], { description: 'Pay run status', default: undefined }),
  ),
  payRunType: t.Optional(
    t.UnionEnum(['Scheduled', 'Unscheduled', 'EarlierYearUpdate'], {
      description: 'Pay run type',
      default: undefined,
    }),
  ),
  calendarType: t.Optional(CalendarTypeSchema),
  postedDateTime: t.Optional(t.Date({ description: 'Posted date time of the pay run' })),
  paySlips: t.Optional(t.Array(PaySlipSchema)),
})

export const PayRunsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  payRuns: t.Optional(t.Array(PayRunSchema)),
})

export const PayRunObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  payRun: t.Optional(PayRunSchema),
})

export const PaySlipObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  paySlip: t.Optional(PaySlipSchema),
})

export const PaySlipsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  paySlips: t.Optional(t.Array(PaySlipSchema)),
})

export const AccountSchema = t.Object({
  accountID: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for Settings.' }),
  ),
  type: t.Optional(
    t.UnionEnum(['PAYELIABILITY', 'WAGESPAYABLE', 'WAGESEXPENSE', 'BANK'], {
      description: 'The assigned AccountType',
      default: undefined,
    }),
  ),
  code: t.Optional(t.String({ description: 'A unique 3 digit number for each Account' })),
  name: t.Optional(t.String({ description: 'Name of the Account.' })),
})

export const AccountsSchema = t.Object({ accounts: t.Optional(t.Array(AccountSchema)) })

export const SettingsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  settings: t.Optional(AccountsSchema),
})

export const BankAccountsSchema = t.Array(BankAccountSchema)

export const TrackingCategorySchema = t.Object({
  employeeGroupsTrackingCategoryID: t.Optional(
    t.String({
      format: 'uuid',
      description: 'The Xero identifier for Employee groups tracking category.',
    }),
  ),
  timesheetTrackingCategoryID: t.Optional(
    t.String({
      format: 'uuid',
      description: 'The Xero identifier for Timesheet tracking category.',
    }),
  ),
})

export const TrackingCategoriesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  trackingCategories: t.Optional(TrackingCategorySchema),
})

export const WorkingWeekSchema = t.Object({
  monday: t.Number({ format: 'double', description: 'The number of hours worked on a Monday' }),
  tuesday: t.Number({ format: 'double', description: 'The number of hours worked on a Tuesday' }),
  wednesday: t.Number({
    format: 'double',
    description: 'The number of hours worked on a Wednesday',
  }),
  thursday: t.Number({ format: 'double', description: 'The number of hours worked on a Thursday' }),
  friday: t.Number({ format: 'double', description: 'The number of hours worked on a Friday' }),
  saturday: t.Number({ format: 'double', description: 'The number of hours worked on a Saturday' }),
  sunday: t.Number({ format: 'double', description: 'The number of hours worked on a Sunday' }),
})

export const WorkingWeeksSchema = t.Array(WorkingWeekSchema)

export const EmployeeWorkingPatternSchema = t.Object({
  payeeWorkingPatternID: t.String({
    format: 'uuid',
    description: 'The Xero identifier for for Employee working pattern',
  }),
  effectiveFrom: t.Date({
    description: 'The effective date of the corresponding salary and wages',
  }),
})

export const EmployeeWorkingPatternsSchema = t.Array(EmployeeWorkingPatternSchema)

export const EmployeeWorkingPatternsObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  payeeWorkingPatterns: t.Optional(EmployeeWorkingPatternsSchema),
})

export const EmployeeWorkingPatternWithWorkingWeeksSchema = t.Object({
  payeeWorkingPatternID: t.String({
    format: 'uuid',
    description: 'The Xero identifier for for Employee working pattern',
  }),
  effectiveFrom: t.Date({
    description: 'The effective date of the corresponding salary and wages',
  }),
  workingWeeks: t.Optional(WorkingWeeksSchema),
})

export const EmployeeWorkingPatternWithWorkingWeeksRequestSchema = t.Object({
  effectiveFrom: t.Date({
    description: 'The effective date of the corresponding salary and wages',
  }),
  workingWeeks: WorkingWeeksSchema,
})

export const EmployeeWorkingPatternWithWorkingWeeksObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  payeeWorkingPattern: t.Optional(EmployeeWorkingPatternWithWorkingWeeksSchema),
})
