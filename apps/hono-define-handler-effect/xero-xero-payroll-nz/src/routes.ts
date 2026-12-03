import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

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

export const AddressSchema = Schema.Struct({
  addressLine1: Schema.String.annotate({
    description: 'Address line 1 for employee home address',
    jsonSchemaExamples: ['19 Taranaki Street'],
  }),
  addressLine2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Address line 2 for employee home address',
      jsonSchemaExamples: ['Apt 4'],
    }),
  ),
  city: Schema.String.annotate({
    description: 'Suburb for employee home address',
    jsonSchemaExamples: ['Wellington'],
  }),
  suburb: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Suburb for employee home address',
      jsonSchemaExamples: ['Te Aro'],
    }),
  ),
  postCode: Schema.String.annotate({
    description: 'PostCode for employee home address',
    jsonSchemaExamples: [6011],
  }),
  countryName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country of HomeAddress',
      jsonSchemaExamples: ['NEW ZEALAND'],
    }),
  ),
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const EmployeeSchema = Schema.Struct({
  employeeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for the employee',
      jsonSchemaExamples: ['d90457c4-f1be-4f2e-b4e3-f766390a7e30'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the employee', jsonSchemaExamples: ['Mrs'] }),
  ),
  firstName: Schema.String.annotate({
    description: 'First name of employee',
    jsonSchemaExamples: ['Karen'],
  }),
  lastName: Schema.String.annotate({
    description: 'Last name of employee',
    jsonSchemaExamples: ['Jones'],
  }),
  dateOfBirth: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'Date of birth of the employee (YYYY-MM-DD)',
    jsonSchemaExamples: ['2019-01-02'],
  }),
  address: AddressSchema,
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address for the employee',
      jsonSchemaExamples: ['developer@me.com'],
    }),
  ),
  gender: Schema.optionalKey(
    Schema.Literals(['M', 'F']).annotate({
      description: 'The employee’s gender',
      jsonSchemaExamples: ['F'],
    }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Employee phone number',
      jsonSchemaExamples: ['415-555-1212'],
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Employment start date of the employee at the time it was requested',
      jsonSchemaExamples: ['2020-01-19'],
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Employment end date of the employee at the time it was requested',
      jsonSchemaExamples: ['2020-01-19'],
    }),
  ),
  payrollCalendarID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for the payroll calendar of the employee',
    }),
  ),
  updatedDateUTC: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UTC timestamp of last update to the employee' }),
  ),
  createdDateUTC: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UTC timestamp when the employee was created in Xero' }),
  ),
  jobTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: "Employee's job title",
      jsonSchemaExamples: ['General Manager'],
    }),
  ),
  engagementType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Engagement type of the employee',
      jsonSchemaExamples: ['Permanent'],
    }),
  ),
  fixedTermEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'End date for an employee with a fixed-term engagement type',
      jsonSchemaExamples: ['2020-01-19'],
    }),
  ),
})

export type Employee = Schema.Schema.Type<typeof EmployeeSchema>

export const EmployeesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  employees: Schema.optionalKey(Schema.Array(EmployeeSchema)),
})

export type Employees = Schema.Schema.Type<typeof EmployeesSchema>

export const EmployeeObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  employee: Schema.optionalKey(EmployeeSchema),
  problem: Schema.optionalKey(ProblemSchema),
})

export type EmployeeObject = Schema.Schema.Type<typeof EmployeeObjectSchema>

export const EmploymentSchema = Schema.Struct({
  payrollCalendarID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero unique identifier for the payroll calendar of the employee',
  }),
  payRunCalendarID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'Xero unique identifier for the payrun calendar for the employee (Deprecated in version 1.1.6)',
    }),
  ),
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Start date of the employment (YYYY-MM-DD)' }),
  engagementType: Schema.String.annotate({
    description: 'Engagement type of the employee',
    jsonSchemaExamples: ['Permanent'],
  }),
  fixedTermEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'End date for an employee with a fixed-term engagement type',
      jsonSchemaExamples: ['2020-01-19'],
    }),
  ),
})

export type Employment = Schema.Schema.Type<typeof EmploymentSchema>

export const EmploymentObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  employment: Schema.optionalKey(EmploymentSchema),
})

export type EmploymentObject = Schema.Schema.Type<typeof EmploymentObjectSchema>

export const TaxCodeSchema = Schema.Literals([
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
]).annotate({ description: 'Tax codes used for employee tax' })

export type TaxCode = Schema.Schema.Type<typeof TaxCodeSchema>

export const EmployeeTaxSchema = Schema.Struct({
  irdNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The IRD Number.', jsonSchemaExamples: [111111111] }),
  ),
  taxCode: Schema.optionalKey(TaxCodeSchema),
  specialTaxRatePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Special tax rate percentage.',
      jsonSchemaExamples: [17.5],
    }),
  ),
  hasSpecialStudentLoanRate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Does the employee have a special student loan rate?',
      jsonSchemaExamples: [true],
    }),
  ),
  specialStudentLoanRatePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The employee student loan rate percentage.',
      jsonSchemaExamples: [2],
    }),
  ),
  isEligibleForKiwiSaver: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The employee eligibility for KiwiSaver. Deprecated, replaced by kiwiSaverStatus. Omit this field from POST requests.',
      jsonSchemaExamples: [true],
      jsonSchemaDeprecated: true,
    }),
  ),
  esctRatePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Employer superannuation contribution tax rate.',
      jsonSchemaExamples: [1],
    }),
  ),
  kiwiSaverContributions: Schema.optionalKey(
    Schema.Literals([
      'MakeContributions',
      'OptOut',
      'OnAContributionsHoliday',
      'OnASavingsSuspension',
      'NotCurrentlyAKiwiSaverMember',
    ]).annotate({
      description:
        "Contribution Option which can be 'MakeContributions' 'OptOut', 'OnAContributionsHoliday', 'OnASavingsSuspension', 'NotCurrentlyAKiwiSaverMember' for employees without a KiwiSaver membership",
      jsonSchemaExamples: ['MakeContributions'],
    }),
  ),
  kiwiSaverStatus: Schema.optionalKey(
    Schema.Literals([
      'ActiveKiwiSaverMember',
      'AutomaticallyEnrolledIntoKiwiSaver',
      'EmployedForLessThan28Days',
      'NotRequiredToBeAutomaticallyEnrolled',
      'OptedIntoKiwiSaver',
      'NotEligibleForKiwiSaver',
    ]).annotate({
      description:
        'KiwiSaver eligibility. Required in POST requests for all tax codes except WT and NSW.',
      jsonSchemaExamples: ['ActiveKiwiSaverMember'],
    }),
  ),
  kiwiSaverEmployeeContributionRatePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Employee Contribution percentage.',
      jsonSchemaExamples: [4],
    }),
  ),
  kiwiSaverEmployerContributionRatePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Employer Contribution percentage.',
      jsonSchemaExamples: [10],
    }),
  ),
  kiwiSaverEmployerSalarySacrificeContributionRatePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Employer Contribution through Salary Sacrifice percentage.',
      jsonSchemaExamples: [2],
    }),
  ),
  kiwiSaverOptOutDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Opt Out Date.', jsonSchemaExamples: ['2020-06-01T00:00:00'] }),
  ),
  kiwiSaverContributionHolidayEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Contribution holiday expiry date or end date.',
      jsonSchemaExamples: ['2019-06-01T00:00:00'],
    }),
  ),
  hasStudentLoanBalance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Does the employee have a remaining student loan balance? Set a remaining balance if you have received a letter from IR.',
      jsonSchemaExamples: [false],
    }),
  ),
  studentLoanBalance: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The employee's student loan balance shown on the letter from IR.",
      jsonSchemaExamples: [30],
    }),
  ),
  studentLoanAsAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date of the letter from IR.',
      jsonSchemaExamples: ['2020-07-01T00:00:00'],
    }),
  ),
  registeredForGST: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Is the employee registered for GST? Required in POST requests when taxCode is WT.',
      jsonSchemaExamples: [true],
    }),
  ),
})

export type EmployeeTax = Schema.Schema.Type<typeof EmployeeTaxSchema>

export const EmployeeTaxObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  employeeTax: Schema.optionalKey(EmployeeTaxSchema),
})

export type EmployeeTaxObject = Schema.Schema.Type<typeof EmployeeTaxObjectSchema>

export const EmployeeOpeningBalanceSchema = Schema.Struct({
  periodEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The opening balance period end date.',
      jsonSchemaExamples: ['2020-07-01T00:00:00'],
    }),
  ),
  daysPaid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The paid number of days.' }),
  ),
  unpaidWeeks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The number of unpaid weeks.' }),
  ),
  grossEarnings: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The gross earnings during the period.' }),
  ),
})

export type EmployeeOpeningBalance = Schema.Schema.Type<typeof EmployeeOpeningBalanceSchema>

export const EmployeeOpeningBalancesObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  openingBalances: Schema.optionalKey(Schema.Array(EmployeeOpeningBalanceSchema)),
})

export type EmployeeOpeningBalancesObject = Schema.Schema.Type<
  typeof EmployeeOpeningBalancesObjectSchema
>

export const EmployeeOpeningBalancesSchema = Schema.Array(EmployeeOpeningBalanceSchema)

export type EmployeeOpeningBalances = Schema.Schema.Type<typeof EmployeeOpeningBalancesSchema>

export const LeavePeriodSchema = Schema.Struct({
  periodStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The Pay Period Start Date (YYYY-MM-DD)' }),
  ),
  periodEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The Pay Period End Date (YYYY-MM-DD)' }),
  ),
  numberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The Number of Units for the leave' }),
  ),
  numberOfUnitsTaken: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of units taken for the leave' }),
  ),
  typeOfUnits: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of units paid for the leave' }),
  ),
  typeOfUnitsTaken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of units taken for the leave' }),
  ),
  periodStatus: Schema.optionalKey(
    Schema.Literals(['Approved', 'Completed', 'Estimated']).annotate({
      description: 'Status of leave',
    }),
  ),
})

export type LeavePeriod = Schema.Schema.Type<typeof LeavePeriodSchema>

export const EmployeeLeaveSchema = Schema.Struct({
  leaveID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for LeaveType',
    }),
  ),
  leaveTypeID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The Xero identifier for LeaveType',
  }),
  description: Schema.String.annotate({
    description: 'The description of the leave  (max length = 50)',
  }),
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Start date of the leave (YYYY-MM-DD)' }),
  endDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'End date of the leave (YYYY-MM-DD)' }),
  periods: Schema.optionalKey(
    Schema.Array(LeavePeriodSchema).annotate({
      description:
        'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
    }),
  ),
  updatedDateUTC: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UTC timestamp of last update to the leave type note' }),
  ),
})

export type EmployeeLeave = Schema.Schema.Type<typeof EmployeeLeaveSchema>

export const EmployeeLeavesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  leave: Schema.optionalKey(Schema.Array(EmployeeLeaveSchema)),
})

export type EmployeeLeaves = Schema.Schema.Type<typeof EmployeeLeavesSchema>

export const EmployeeLeaveObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  leave: Schema.optionalKey(EmployeeLeaveSchema),
})

export type EmployeeLeaveObject = Schema.Schema.Type<typeof EmployeeLeaveObjectSchema>

export const LeavePeriodsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  periods: Schema.optionalKey(Schema.Array(LeavePeriodSchema)),
})

export type LeavePeriods = Schema.Schema.Type<typeof LeavePeriodsSchema>

export const EmployeeLeaveBalanceSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the leave type.',
      jsonSchemaExamples: ['Holiday'],
    }),
  ),
  leaveTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for leave type',
    }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The employees current balance for the corresponding leave type.',
    }),
  ),
  typeOfUnits: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the units of the leave.',
      jsonSchemaExamples: ['hours'],
    }),
  ),
})

export type EmployeeLeaveBalance = Schema.Schema.Type<typeof EmployeeLeaveBalanceSchema>

export const EmployeeLeaveBalancesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  leaveBalances: Schema.optionalKey(Schema.Array(EmployeeLeaveBalanceSchema)),
})

export type EmployeeLeaveBalances = Schema.Schema.Type<typeof EmployeeLeaveBalancesSchema>

export const EmployeeStatutoryLeaveBalanceSchema = Schema.Struct({
  leaveType: Schema.optionalKey(
    Schema.Literals(['Sick', 'Adoption', 'Maternity', 'Paternity', 'Sharedparental']).annotate({
      description: 'The type of statutory leave',
    }),
  ),
  balanceRemaining: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The balance remaining for the corresponding leave type as of specified date.',
    }),
  ),
  units: Schema.optionalKey(
    Schema.Literal('Hours').annotate({ description: 'The units will be "Hours"' }),
  ),
})

export type EmployeeStatutoryLeaveBalance = Schema.Schema.Type<
  typeof EmployeeStatutoryLeaveBalanceSchema
>

export const EmployeeStatutoryLeaveBalanceObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  leaveBalance: Schema.optionalKey(EmployeeStatutoryLeaveBalanceSchema),
})

export type EmployeeStatutoryLeaveBalanceObject = Schema.Schema.Type<
  typeof EmployeeStatutoryLeaveBalanceObjectSchema
>

export const EmployeeStatutoryLeaveSummarySchema = Schema.Struct({
  statutoryLeaveID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique identifier (guid) of a statutory leave.',
    }),
  ),
  employeeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique identifier (guid) of the employee',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['Sick', 'Adoption', 'Maternity', 'Paternity', 'Sharedparental']).annotate({
      description: 'The category of statutory leave',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date when the leave starts' }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date when the leave ends' }),
  ),
  isEntitled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the leave was entitled to receive payment' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['Pending', 'In-Progress', 'Completed']).annotate({
      description: 'The status of the leave',
    }),
  ),
})

export type EmployeeStatutoryLeaveSummary = Schema.Schema.Type<
  typeof EmployeeStatutoryLeaveSummarySchema
>

export const EmployeeStatutoryLeavesSummariesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  statutoryLeaves: Schema.optionalKey(Schema.Array(EmployeeStatutoryLeaveSummarySchema)),
})

export type EmployeeStatutoryLeavesSummaries = Schema.Schema.Type<
  typeof EmployeeStatutoryLeavesSummariesSchema
>

export const EmployeeStatutorySickLeaveSchema = Schema.Struct({
  statutoryLeaveID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique identifier (guid) of a statutory leave',
    }),
  ),
  employeeID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier (guid) of the employee',
  }),
  leaveTypeID: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The unique identifier (guid) of the "Statutory Sick Leave (non-pensionable)" pay item',
  }),
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date when the leave starts' }),
  endDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The date when the leave ends' }),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the type of statutory leave',
      jsonSchemaExamples: ['Sick'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'the type of statutory leave',
      jsonSchemaExamples: ['Pending'],
    }),
  ),
  workPattern: Schema.Array(Schema.String).annotate({
    description:
      'The days of the work week the employee is scheduled to work at the time the leave is taken',
  }),
  isPregnancyRelated: Schema.Boolean.annotate({
    description: 'Whether the sick leave was pregnancy related',
  }),
  sufficientNotice: Schema.Boolean.annotate({
    description:
      'Whether the employee provided sufficient notice and documentation as required by the employer supporting the sick leave request',
  }),
  isEntitled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the leave was entitled to receive payment' }),
  ),
  entitlementWeeksRequested: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of requested time (in weeks)' }),
  ),
  entitlementWeeksQualified: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The amount of statutory sick leave time off (in weeks) that is available to take at the time the leave was requested',
    }),
  ),
  entitlementWeeksRemaining: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A calculated amount of time (in weeks) that remains for the statutory sick leave period',
    }),
  ),
  overlapsWithOtherLeave: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether another leave (Paternity, Shared Parental specifically) occurs during the requested leave's period. While this is allowed it could affect payment amounts",
    }),
  ),
  entitlementFailureReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'UnableToCalculateAwe',
        'AweLowerThanLel',
        'NotQualifiedInPreviousPiw',
        'ExceededMaximumEntitlementWeeksOfSsp',
        'ExceededMaximumDurationOfPiw',
        'SufficientNoticeNotGiven',
      ]),
    ).annotate({
      description:
        'If the leave requested was considered "not entitled", the reasons why are listed here.',
    }),
  ),
})

export type EmployeeStatutorySickLeave = Schema.Schema.Type<typeof EmployeeStatutorySickLeaveSchema>

export const EmployeeStatutorySickLeavesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  statutorySickLeave: Schema.optionalKey(Schema.Array(EmployeeStatutorySickLeaveSchema)),
})

export type EmployeeStatutorySickLeaves = Schema.Schema.Type<
  typeof EmployeeStatutorySickLeavesSchema
>

export const EmployeeStatutorySickLeaveObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  statutorySickLeave: Schema.optionalKey(EmployeeStatutorySickLeaveSchema),
})

export type EmployeeStatutorySickLeaveObject = Schema.Schema.Type<
  typeof EmployeeStatutorySickLeaveObjectSchema
>

export const EmployeeLeaveTypeSchema = Schema.Struct({
  leaveTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for leave type',
    }),
  ),
  scheduleOfAccrual: Schema.optionalKey(
    Schema.Literals([
      'AnnuallyAfter6Months',
      'OnAnniversaryDate',
      'PercentageOfGrossEarnings',
      'NoAccruals',
    ]).annotate({ description: 'The schedule of accrual' }),
  ),
  unitsAccruedAnnually: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of units accrued for the leave annually. This is 0 when the ScheduleOfAccrual chosen is "NoAccruals"',
    }),
  ),
  typeOfUnitsToAccrue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of units accrued for the leave annually' }),
  ),
  maximumToAccrue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The maximum number of units that can be accrued for the leave',
    }),
  ),
  openingBalance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The initial number of units assigned when the leave was added to the employee',
    }),
  ),
  openingBalanceTypeOfUnits: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of units for the opening balance' }),
  ),
  rateAccruedHourly: Schema.optionalKey(
    Schema.Number.annotate({ description: 'not supported in Payroll NZ' }),
  ),
  percentageOfGrossEarnings: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Specific for scheduleOfAccrual having percentage of gross earnings. Identifies how much percentage of gross earnings is accrued per pay period.',
    }),
  ),
  includeHolidayPayEveryPay: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specific to Holiday pay. Flag determining if pay for leave type is added on each pay run.',
    }),
  ),
  showAnnualLeaveInAdvance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Specific to Annual Leave. Flag to include leave available to take in advance in the balance in the payslip',
    }),
  ),
  annualLeaveTotalAmountPaid: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Specific to Annual Leave. Annual leave balance in dollars',
    }),
  ),
  scheduleOfAccrualDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date when an employee becomes entitled to their accrual.',
      jsonSchemaExamples: ['2020-01-19'],
    }),
  ),
})

export type EmployeeLeaveType = Schema.Schema.Type<typeof EmployeeLeaveTypeSchema>

export const EmployeeLeaveTypesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  leaveTypes: Schema.optionalKey(Schema.Array(EmployeeLeaveTypeSchema)),
})

export type EmployeeLeaveTypes = Schema.Schema.Type<typeof EmployeeLeaveTypesSchema>

export const EmployeeLeaveSetupSchema = Schema.Struct({
  includeHolidayPay: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Identifier if holiday pay will be included in each payslip',
      jsonSchemaExamples: [false],
    }),
  ),
  holidayPayOpeningBalance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Initial holiday pay balance. A percentage — usually 8% — of gross earnings since their last work anniversary.',
      jsonSchemaExamples: [10.5],
    }),
  ),
  annualLeaveOpeningBalance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Initial annual leave balance. The balance at their last anniversary, less any leave taken since then and excluding accrued annual leave.',
      jsonSchemaExamples: [25.89],
    }),
  ),
  negativeAnnualLeaveBalancePaidAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The dollar value of annual leave opening balance if negative.',
      jsonSchemaExamples: [10],
    }),
  ),
  SickLeaveToAccrueAnnually: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
      jsonSchemaExamples: [100.5],
    }),
  ),
  SickLeaveMaximumToAccrue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Maximum number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
      jsonSchemaExamples: [200.5],
    }),
  ),
  sickLeaveOpeningBalance: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Initial sick leave balance. This will be positive unless they've taken sick leave in advance",
      jsonSchemaExamples: [10.5],
    }),
  ),
  SickLeaveScheduleOfAccrual: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Set Schedule of Accrual Type for Sick Leave',
      jsonSchemaExamples: ['OnAnniversaryDate'],
    }),
  ),
  SickLeaveAnniversaryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'If Sick Leave Schedule of Accrual is "OnAnniversaryDate", this is the date when entitled to Sick Leave. When null the Employee\'s start date is used as the anniversary date',
      jsonSchemaExamples: ['2020-01-19'],
    }),
  ),
  AnnualLeaveAnniversaryDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        "The first date the employee will accrue Annual Leave. When null the Employee's start date is used as the anniversary date",
      jsonSchemaExamples: ['2020-01-19'],
    }),
  ),
})

export type EmployeeLeaveSetup = Schema.Schema.Type<typeof EmployeeLeaveSetupSchema>

export const EmployeeLeaveSetupObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  leaveSetup: Schema.optionalKey(EmployeeLeaveSetupSchema),
})

export type EmployeeLeaveSetupObject = Schema.Schema.Type<typeof EmployeeLeaveSetupObjectSchema>

export const EmployeeLeaveTypeObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  leaveType: Schema.optionalKey(EmployeeLeaveTypeSchema),
})

export type EmployeeLeaveTypeObject = Schema.Schema.Type<typeof EmployeeLeaveTypeObjectSchema>

export const EarningsTemplateSchema = Schema.Struct({
  payTemplateEarningID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for the earnings template',
    }),
  ),
  ratePerUnit: Schema.optionalKey(Schema.Number.annotate({ description: 'The rate per unit' })),
  numberOfUnits: Schema.optionalKey(Schema.Number.annotate({ description: 'The rate per unit' })),
  fixedAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The fixed amount per period' }),
  ),
  earningsRateID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The corresponding earnings rate identifier',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The read-only name of the Earning Template.' }),
  ),
})

export type EarningsTemplate = Schema.Schema.Type<typeof EarningsTemplateSchema>

export const EarningsTemplatesSchema = Schema.Array(EarningsTemplateSchema)

export type EarningsTemplates = Schema.Schema.Type<typeof EarningsTemplatesSchema>

export const EmployeePayTemplateSchema = Schema.Struct({
  employeeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the employee',
    }),
  ),
  earningTemplates: EarningsTemplatesSchema,
})

export type EmployeePayTemplate = Schema.Schema.Type<typeof EmployeePayTemplateSchema>

export const EmployeePayTemplateObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  payTemplate: Schema.optionalKey(EmployeePayTemplateSchema),
})

export type EmployeePayTemplateObject = Schema.Schema.Type<typeof EmployeePayTemplateObjectSchema>

export const EmployeePayTemplatesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  payTemplate: Schema.optionalKey(EmployeePayTemplateSchema),
})

export type EmployeePayTemplates = Schema.Schema.Type<typeof EmployeePayTemplatesSchema>

export const EmployeeEarningsTemplatesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  earningTemplates: Schema.optionalKey(Schema.Array(EarningsTemplateSchema)),
})

export type EmployeeEarningsTemplates = Schema.Schema.Type<typeof EmployeeEarningsTemplatesSchema>

export const EarningsTemplateObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  earningTemplate: Schema.optionalKey(EarningsTemplateSchema),
})

export type EarningsTemplateObject = Schema.Schema.Type<typeof EarningsTemplateObjectSchema>

export const BenefitSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for superannuation',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of the superannuations' }),
  category: Schema.Literals(['KiwiSaver', 'ComplyingFund', 'Other']).annotate({
    description: 'Superannuations Category type',
  }),
  liabilityAccountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero identifier for Liability Account',
  }),
  expenseAccountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero identifier for Expense Account',
  }),
  calculationTypeNZ: Schema.optionalKey(
    Schema.Literals(['FixedAmount', 'PercentageOfTaxableEarnings']).annotate({
      description:
        'Calculation Type of the superannuation either FixedAmount or PercentageOfTaxableEarnings',
    }),
  ),
  standardAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Standard amount of the superannuation' }),
  ),
  percentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Percentage of Taxable Earnings of the superannuation' }),
  ),
  companyMax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Company Maximum amount of the superannuation' }),
  ),
  currentRecord: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of a record is active or not.' }),
  ),
})

export type Benefit = Schema.Schema.Type<typeof BenefitSchema>

export const SuperannuationsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  benefits: Schema.optionalKey(Schema.Array(BenefitSchema)),
})

export type Superannuations = Schema.Schema.Type<typeof SuperannuationsSchema>

export const SuperannuationObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  benefit: Schema.optionalKey(BenefitSchema),
})

export type SuperannuationObject = Schema.Schema.Type<typeof SuperannuationObjectSchema>

export const DeductionSchema = Schema.Struct({
  deductionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for Deduction',
    }),
  ),
  deductionName: Schema.String.annotate({ description: 'Name of the deduction' }),
  deductionCategory: Schema.Literals([
    'PayrollGiving',
    'KiwiSaverVoluntaryContributions',
    'Superannuation',
    'NzOther',
  ]).annotate({ description: 'Deduction Category type' }),
  liabilityAccountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero identifier for Liability Account',
  }),
  currentRecord: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of a record is active or not.' }),
  ),
  standardAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Standard amount of the deduction.' }),
  ),
})

export type Deduction = Schema.Schema.Type<typeof DeductionSchema>

export const DeductionsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  deductions: Schema.optionalKey(Schema.Array(DeductionSchema)),
})

export type Deductions = Schema.Schema.Type<typeof DeductionsSchema>

export const DeductionObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  deduction: Schema.optionalKey(DeductionSchema),
})

export type DeductionObject = Schema.Schema.Type<typeof DeductionObjectSchema>

export const StatutoryDeductionCategorySchema = Schema.Literals([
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
]).annotate({ description: 'Statutory Deduction Category' })

export type StatutoryDeductionCategory = Schema.Schema.Type<typeof StatutoryDeductionCategorySchema>

export const StatutoryDeductionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for earnings order',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the earnings order' })),
  statutoryDeductionCategory: Schema.optionalKey(StatutoryDeductionCategorySchema),
  liabilityAccountId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for Liability Account',
    }),
  ),
  currentRecord: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of a record is active or not.' }),
  ),
})

export type StatutoryDeduction = Schema.Schema.Type<typeof StatutoryDeductionSchema>

export const StatutoryDeductionsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  statutoryDeductions: Schema.optionalKey(Schema.Array(StatutoryDeductionSchema)),
})

export type StatutoryDeductions = Schema.Schema.Type<typeof StatutoryDeductionsSchema>

export const StatutoryDeductionObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  statutoryDeduction: Schema.optionalKey(StatutoryDeductionSchema),
})

export type StatutoryDeductionObject = Schema.Schema.Type<typeof StatutoryDeductionObjectSchema>

export const EarningsOrderSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for an earning rate',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of the earning order' }),
  statutoryDeductionCategory: Schema.optionalKey(StatutoryDeductionCategorySchema),
  liabilityAccountId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for Liability Account',
    }),
  ),
  currentRecord: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Identifier of a record is active or not.',
  }),
})

export type EarningsOrder = Schema.Schema.Type<typeof EarningsOrderSchema>

export const EarningsOrdersSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  statutoryDeductions: Schema.optionalKey(Schema.Array(EarningsOrderSchema)),
})

export type EarningsOrders = Schema.Schema.Type<typeof EarningsOrdersSchema>

export const EarningsOrderObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  statutoryDeduction: Schema.optionalKey(EarningsOrderSchema),
})

export type EarningsOrderObject = Schema.Schema.Type<typeof EarningsOrderObjectSchema>

export const EarningsRateSchema = Schema.Struct({
  earningsRateID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for an earning rate',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of the earning rate' }),
  earningsType: Schema.Literals([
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
  ]).annotate({
    description: 'Indicates how an employee will be paid when taking this type of earning',
  }),
  rateType: Schema.Literals([
    'RatePerUnit',
    'MultipleOfOrdinaryEarningsRate',
    'FixedAmount',
  ]).annotate({ description: 'Indicates the type of the earning rate' }),
  typeOfUnits: Schema.String.annotate({ description: 'The type of units used to record earnings' }),
  currentRecord: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether an earning type is active' }),
  ),
  expenseAccountID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The account that will be used for the earnings rate',
  }),
  ratePerUnit: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Default rate per unit (optional). Only applicable if RateType is RatePerUnit',
    }),
  ),
  multipleOfOrdinaryEarningsRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'This is the multiplier used to calculate the rate per unit, based on the employee’s ordinary earnings rate. For example, for time and a half enter 1.5. Only applicable if RateType is MultipleOfOrdinaryEarningsRate',
    }),
  ),
  fixedAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Optional Fixed Rate Amount. Applicable for FixedAmount Rate',
    }),
  ),
})

export type EarningsRate = Schema.Schema.Type<typeof EarningsRateSchema>

export const EarningsRatesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  earningsRates: Schema.optionalKey(Schema.Array(EarningsRateSchema)),
})

export type EarningsRates = Schema.Schema.Type<typeof EarningsRatesSchema>

export const EarningsRateObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  earningsRate: Schema.optionalKey(EarningsRateSchema),
})

export type EarningsRateObject = Schema.Schema.Type<typeof EarningsRateObjectSchema>

export const LeaveTypeSchema = Schema.Struct({
  leaveTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for the leave type',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of the leave type' }),
  isPaidLeave: Schema.Boolean.annotate({
    description: 'Indicate that an employee will be paid when taking this type of leave',
  }),
  showOnPayslip: Schema.Boolean.annotate({
    description:
      'Indicate that a balance for this leave type to be shown on the employee’s payslips',
  }),
  updatedDateUTC: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UTC timestamp of last update to the leave type note' }),
  ),
  isActive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Shows whether the leave type is active or not' }),
  ),
  typeOfUnits: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of units to be paid for the leave type' }),
  ),
  typeOfUnitsToAccrue: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of units to be accrued for the leave type' }),
  ),
})

export type LeaveType = Schema.Schema.Type<typeof LeaveTypeSchema>

export const LeaveTypesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  leaveTypes: Schema.optionalKey(Schema.Array(LeaveTypeSchema)),
})

export type LeaveTypes = Schema.Schema.Type<typeof LeaveTypesSchema>

export const LeaveTypeObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  leaveType: Schema.optionalKey(LeaveTypeSchema),
})

export type LeaveTypeObject = Schema.Schema.Type<typeof LeaveTypeObjectSchema>

export const ReimbursementSchema = Schema.Struct({
  reimbursementID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for a reimbursement',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of the reimbursement' }),
  accountID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero unique identifier for the account used for the reimbursement',
  }),
  currentRecord: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates that whether the reimbursement is active' }),
  ),
  reimbursementCategory: Schema.optionalKey(
    Schema.Literals(['GST', 'NoGST', 'GSTInclusive']).annotate({
      description: 'See Reimbursement Categories',
    }),
  ),
  calculationType: Schema.optionalKey(
    Schema.Literals(['Unknown', 'FixedAmount', 'RatePerUnit']).annotate({
      description: 'See Calculation Types',
    }),
  ),
  standardAmount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional Fixed Rate Amount. Applicable when calculation type is Fixed Amount',
    }),
  ),
  standardTypeOfUnits: Schema.optionalKey(
    Schema.Literals(['Hours', 'km']).annotate({
      description: 'Optional Type Of Units. Applicable when calculation type is Rate Per Unit',
    }),
  ),
  standardRatePerUnit: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Optional Rate Per Unit. Applicable when calculation type is Rate Per Unit',
    }),
  ),
})

export type Reimbursement = Schema.Schema.Type<typeof ReimbursementSchema>

export const ReimbursementsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  reimbursements: Schema.optionalKey(Schema.Array(ReimbursementSchema)),
})

export type Reimbursements = Schema.Schema.Type<typeof ReimbursementsSchema>

export const ReimbursementObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  reimbursement: Schema.optionalKey(ReimbursementSchema),
})

export type ReimbursementObject = Schema.Schema.Type<typeof ReimbursementObjectSchema>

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
    Schema.Literals(['Draft', 'Approved', 'Completed', 'Requested']).annotate({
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

export const CalendarTypeSchema = Schema.Literals([
  'Weekly',
  'Fortnightly',
  'FourWeekly',
  'Monthly',
  'Annual',
  'Quarterly',
  'TwiceMonthly',
]).annotate({ description: 'Calendar type of the pay run' })

export type CalendarType = Schema.Schema.Type<typeof CalendarTypeSchema>

export const PayRunCalendarSchema = Schema.Struct({
  payrollCalendarID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for the payroll calendar',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of the calendar' }),
  calendarType: CalendarTypeSchema,
  periodStartDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Period start date of the calendar' }),
  periodEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Period end date of the calendar' }),
  ),
  paymentDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Payment date of the calendar' }),
  updatedDateUTC: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UTC timestamp of the last update to the pay run calendar' }),
  ),
})

export type PayRunCalendar = Schema.Schema.Type<typeof PayRunCalendarSchema>

export const PayRunCalendarsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  payRunCalendars: Schema.optionalKey(Schema.Array(PayRunCalendarSchema)),
})

export type PayRunCalendars = Schema.Schema.Type<typeof PayRunCalendarsSchema>

export const PayRunCalendarObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  payRunCalendar: Schema.optionalKey(PayRunCalendarSchema),
})

export type PayRunCalendarObject = Schema.Schema.Type<typeof PayRunCalendarObjectSchema>

export const BankAccountSchema = Schema.Struct({
  accountName: Schema.String.annotate({ description: 'Bank account name (max length = 32)' }),
  accountNumber: Schema.String.annotate({
    description: 'Bank account number (digits only; max length = 8)',
  }),
  sortCode: Schema.String.annotate({ description: 'Bank account sort code (6 digits)' }),
  particulars: Schema.optionalKey(
    Schema.String.annotate({ description: 'Particulars that appear on the statement.' }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Code of a transaction that appear on the statement.' }),
  ),
  dollarAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Dollar amount of a transaction.' }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Statement Text/reference for a transaction that appear on the statement.',
    }),
  ),
  calculationType: Schema.optionalKey(
    Schema.Literals(['FixedAmount', 'Balance']).annotate({
      description: "Calculation type for the transaction can be 'Fixed Amount' or 'Balance'",
    }),
  ),
})

export type BankAccount = Schema.Schema.Type<typeof BankAccountSchema>

export const PaymentMethodSchema = Schema.Struct({
  paymentMethod: Schema.optionalKey(
    Schema.Literals(['Cheque', 'Electronically', 'Manual']).annotate({
      description: 'The payment method code',
    }),
  ),
  bankAccounts: Schema.optionalKey(Schema.Array(BankAccountSchema)),
})

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const PaymentMethodObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  paymentMethod: Schema.optionalKey(PaymentMethodSchema),
})

export type PaymentMethodObject = Schema.Schema.Type<typeof PaymentMethodObjectSchema>

export const SalaryAndWageSchema = Schema.Struct({
  salaryAndWagesID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for a salary and wages record',
    }),
  ),
  earningsRateID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero unique identifier for an earnings rate',
  }),
  numberOfUnitsPerWeek: Schema.Number.annotate({
    description: 'The Number of Units per week for the corresponding salary and wages',
  }),
  ratePerUnit: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The rate of each unit for the corresponding salary and wages',
    }),
  ),
  numberOfUnitsPerDay: Schema.Number.annotate({
    description: 'The Number of Units per day for the corresponding salary and wages',
  }),
  daysPerWeek: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The days per week for the salary.' }),
  ),
  effectiveFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The effective date of the corresponding salary and wages' }),
  annualSalary: Schema.Number.annotate({ description: 'The annual salary' }),
  status: Schema.Literals(['Active', 'Pending', 'History']).annotate({
    description: 'The current status of the corresponding salary and wages',
  }),
  paymentType: Schema.Literals(['Salary', 'Hourly']).annotate({
    description: 'The type of the payment of the corresponding salary and wages',
  }),
  workPatternType: Schema.optionalKey(
    Schema.Literals(['DaysAndHours', 'RegularWeek']).annotate({
      description: 'The type of the Working Pattern of the corresponding salary and wages',
    }),
  ),
})

export type SalaryAndWage = Schema.Schema.Type<typeof SalaryAndWageSchema>

export const SalaryAndWagesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  salaryAndWages: Schema.optionalKey(Schema.Array(SalaryAndWageSchema)),
})

export type SalaryAndWages = Schema.Schema.Type<typeof SalaryAndWagesSchema>

export const SalaryAndWageObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  salaryAndWages: Schema.optionalKey(SalaryAndWageSchema),
})

export type SalaryAndWageObject = Schema.Schema.Type<typeof SalaryAndWageObjectSchema>

export const EarningsLineSchema = Schema.Struct({
  earningsLineID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll earnings line',
    }),
  ),
  earningsRateID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll earnings rate',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'name of earnings rate for display in UI' }),
  ),
  ratePerUnit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Rate per unit for earnings line' }),
  ),
  numberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Earnings number of units' }),
  ),
  fixedAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the earnings line.' }),
  ),
  isLinkedToTimesheet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Identifies if the earnings is taken from the timesheet. False for earnings line',
    }),
  ),
  isAverageDailyPayRate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Identifies if the earnings is using an average daily pay rate',
    }),
  ),
  isSystemGenerated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to identify whether the earnings line is system generated or not.',
    }),
  ),
})

export type EarningsLine = Schema.Schema.Type<typeof EarningsLineSchema>

export const EarningsLinesSchema = Schema.Array(EarningsLineSchema)

export type EarningsLines = Schema.Schema.Type<typeof EarningsLinesSchema>

export const LeaveEarningsLineSchema = Schema.Struct({
  earningsLineID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll earnings line',
    }),
  ),
  earningsRateID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll leave earnings rate',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'name of earnings rate for display in UI' }),
  ),
  ratePerUnit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Rate per unit for leave earnings line' }),
  ),
  numberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Leave earnings number of units' }),
  ),
  fixedAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Leave earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the earnings line.' }),
  ),
  isLinkedToTimesheet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Identifies if the leave earnings is taken from the timesheet. False for leave earnings line',
    }),
  ),
  isAverageDailyPayRate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Identifies if the earnings is using an average daily pay rate',
    }),
  ),
  isSystemGenerated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to identify whether the earnings line is system generated or not.',
    }),
  ),
})

export type LeaveEarningsLine = Schema.Schema.Type<typeof LeaveEarningsLineSchema>

export const LeaveEarningsLinesSchema = Schema.Array(LeaveEarningsLineSchema)

export type LeaveEarningsLines = Schema.Schema.Type<typeof LeaveEarningsLinesSchema>

export const TimesheetEarningsLineSchema = Schema.Struct({
  earningsLineID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll earnings line',
    }),
  ),
  earningsRateID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll leave earnings rate',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'name of earnings rate for display in UI' }),
  ),
  ratePerUnit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Rate per unit for leave earnings line' }),
  ),
  numberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Leave earnings number of units' }),
  ),
  fixedAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Leave earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the earnings line.' }),
  ),
  isLinkedToTimesheet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Identifies if the leave earnings is taken from the timesheet. False for leave earnings line',
    }),
  ),
  isAverageDailyPayRate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Identifies if the earnings is using an average daily pay rate',
    }),
  ),
  isSystemGenerated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to identify whether the earnings line is system generated or not.',
    }),
  ),
})

export type TimesheetEarningsLine = Schema.Schema.Type<typeof TimesheetEarningsLineSchema>

export const TimesheetEarningsLinesSchema = Schema.Array(TimesheetEarningsLineSchema)

export type TimesheetEarningsLines = Schema.Schema.Type<typeof TimesheetEarningsLinesSchema>

export const DeductionLineSchema = Schema.Struct({
  deductionTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll deduction',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'name of earnings rate for display in UI' }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the deduction line' }),
  ),
  subjectToTax: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifies if the deduction is subject to tax' }),
  ),
  percentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Deduction rate percentage' }),
  ),
})

export type DeductionLine = Schema.Schema.Type<typeof DeductionLineSchema>

export const DeductionLinesSchema = Schema.Array(DeductionLineSchema)

export type DeductionLines = Schema.Schema.Type<typeof DeductionLinesSchema>

export const ReimbursementLineSchema = Schema.Struct({
  reimbursementTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll reimbursement',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reimbursement line description' }),
  ),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Reimbursement amount' })),
  ratePerUnit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Rate per unit for leave earnings line' }),
  ),
  numberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Leave earnings number of units' }),
  ),
})

export type ReimbursementLine = Schema.Schema.Type<typeof ReimbursementLineSchema>

export const ReimbursementLinesSchema = Schema.Array(ReimbursementLineSchema)

export type ReimbursementLines = Schema.Schema.Type<typeof ReimbursementLinesSchema>

export const LeaveAccrualLineSchema = Schema.Struct({
  leaveTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for the Leave type',
    }),
  ),
  numberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Leave accrual number of units' }),
  ),
})

export type LeaveAccrualLine = Schema.Schema.Type<typeof LeaveAccrualLineSchema>

export const LeaveAccrualLinesSchema = Schema.Array(LeaveAccrualLineSchema)

export type LeaveAccrualLines = Schema.Schema.Type<typeof LeaveAccrualLinesSchema>

export const SuperannuationLineSchema = Schema.Struct({
  superannuationTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll superannuation type',
    }),
  ),
  displayName: Schema.optionalKey(Schema.String.annotate({ description: 'Benefit display name' })),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the superannuation line' }),
  ),
  fixedAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Superannuation fixed amount' }),
  ),
  percentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Superannuation rate percentage' }),
  ),
  manualAdjustment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'manual adjustment made' }),
  ),
})

export type SuperannuationLine = Schema.Schema.Type<typeof SuperannuationLineSchema>

export const SuperannuationLinesSchema = Schema.Array(SuperannuationLineSchema)

export type SuperannuationLines = Schema.Schema.Type<typeof SuperannuationLinesSchema>

export const PaymentLineSchema = Schema.Struct({
  paymentLineID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll payment line',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the payment line' }),
  ),
  accountNumber: Schema.optionalKey(Schema.String.annotate({ description: 'The account number' })),
  sortCode: Schema.optionalKey(Schema.String.annotate({ description: 'The account sort code' })),
  accountName: Schema.optionalKey(Schema.String.annotate({ description: 'The account name' })),
})

export type PaymentLine = Schema.Schema.Type<typeof PaymentLineSchema>

export const PaymentLinesSchema = Schema.Array(PaymentLineSchema)

export type PaymentLines = Schema.Schema.Type<typeof PaymentLinesSchema>

export const TaxLineSchema = Schema.Struct({
  taxLineID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll tax line',
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Tax line description' })),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'The amount of the tax line' })),
  globalTaxTypeID: Schema.optionalKey(Schema.String.annotate({ description: 'Tax type ID' })),
  manualAdjustment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifies if the tax line is a manual adjustment' }),
  ),
})

export type TaxLine = Schema.Schema.Type<typeof TaxLineSchema>

export const TaxLinesSchema = Schema.Array(TaxLineSchema)

export type TaxLines = Schema.Schema.Type<typeof TaxLinesSchema>

export const StatutoryDeductionLineSchema = Schema.Struct({
  statutoryDeductionTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll statutory deduction type',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the statutory deduction line' }),
  ),
  fixedAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Fixed Amount' })),
  manualAdjustment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifies if the tax line is a manual adjustment' }),
  ),
})

export type StatutoryDeductionLine = Schema.Schema.Type<typeof StatutoryDeductionLineSchema>

export const StatutoryDeductionLinesSchema = Schema.Array(StatutoryDeductionLineSchema)

export type StatutoryDeductionLines = Schema.Schema.Type<typeof StatutoryDeductionLinesSchema>

export const TaxSettingsSchema = Schema.Struct({
  periodUnits: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of units for the period type' }),
  ),
  periodType: Schema.optionalKey(
    Schema.Literals(['weeks', 'months']).annotate({
      description: 'The type of period ("weeks" or "months")',
      jsonSchemaExamples: ['weeks'],
    }),
  ),
  taxCode: Schema.optionalKey(TaxCodeSchema),
  specialTaxRate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tax rate for STC and WT' }),
  ),
  lumpSumTaxCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tax code for a lump sum amount' }),
  ),
  lumpSumAmount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The total of the lump sum amount' }),
  ),
})

export type TaxSettings = Schema.Schema.Type<typeof TaxSettingsSchema>

export const GrossEarningsHistorySchema = Schema.Struct({
  daysPaid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of days the employee worked in the pay period (0 - 365)',
    }),
  ),
  unpaidWeeks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "Number of full weeks the employee didn't work in the pay period (0 - 52)",
    }),
  ),
})

export type GrossEarningsHistory = Schema.Schema.Type<typeof GrossEarningsHistorySchema>

export const PaySlipSchema = Schema.Struct({
  paySlipID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for a PaySlip',
    }),
  ),
  employeeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for payroll employee',
    }),
  ),
  payRunID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for the associated payrun',
    }),
  ),
  lastEdited: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The date payslip was last updated' }),
  ),
  firstName: Schema.optionalKey(Schema.String.annotate({ description: 'Employee first name' })),
  lastName: Schema.optionalKey(Schema.String.annotate({ description: 'Employee last name' })),
  totalEarnings: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total earnings before any deductions. Same as gross earnings for NZ.',
    }),
  ),
  grossEarnings: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total earnings before any deductions. Same as total earnings for NZ.',
    }),
  ),
  totalPay: Schema.optionalKey(Schema.Number.annotate({ description: 'The employee net pay' })),
  totalEmployerTaxes: Schema.optionalKey(
    Schema.Number.annotate({ description: "The employer's tax obligation" }),
  ),
  totalEmployeeTaxes: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The part of an employee's earnings that is deducted for tax purposes",
    }),
  ),
  totalDeductions: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Total amount subtracted from an employee's earnings to reach total pay",
    }),
  ),
  totalReimbursements: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
    }),
  ),
  totalStatutoryDeductions: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Total amounts required by law to subtract from the employee's earnings",
    }),
  ),
  totalSuperannuation: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
    }),
  ),
  bacsHash: Schema.optionalKey(Schema.String.annotate({ description: 'BACS Service User Number' })),
  paymentMethod: Schema.optionalKey(
    Schema.Literals(['Cheque', 'Electronically', 'Manual']).annotate({
      description: 'The payment method code',
    }),
  ),
  earningsLines: Schema.optionalKey(EarningsLinesSchema),
  leaveEarningsLines: Schema.optionalKey(LeaveEarningsLinesSchema),
  timesheetEarningsLines: Schema.optionalKey(TimesheetEarningsLinesSchema),
  deductionLines: Schema.optionalKey(DeductionLinesSchema),
  reimbursementLines: Schema.optionalKey(ReimbursementLinesSchema),
  leaveAccrualLines: Schema.optionalKey(LeaveAccrualLinesSchema),
  superannuationLines: Schema.optionalKey(SuperannuationLinesSchema),
  paymentLines: Schema.optionalKey(PaymentLinesSchema),
  employeeTaxLines: Schema.optionalKey(TaxLinesSchema),
  employerTaxLines: Schema.optionalKey(TaxLinesSchema),
  statutoryDeductionLines: Schema.optionalKey(StatutoryDeductionLinesSchema),
  taxSettings: Schema.optionalKey(TaxSettingsSchema),
  grossEarningsHistory: Schema.optionalKey(GrossEarningsHistorySchema),
})

export type PaySlip = Schema.Schema.Type<typeof PaySlipSchema>

export const PayRunSchema = Schema.Struct({
  payRunID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for the pay run',
    }),
  ),
  payrollCalendarID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for the payroll calendar',
    }),
  ),
  periodStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Period start date of the payroll calendar' }),
  ),
  periodEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Period end date of the payroll calendar' }),
  ),
  paymentDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Payment date of the pay run' }),
  ),
  totalCost: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total cost of the pay run' }),
  ),
  totalPay: Schema.optionalKey(Schema.Number.annotate({ description: 'Total pay of the pay run' })),
  payRunStatus: Schema.optionalKey(
    Schema.Literals(['Draft', 'Posted']).annotate({ description: 'Pay run status' }),
  ),
  payRunType: Schema.optionalKey(
    Schema.Literals(['Scheduled', 'Unscheduled', 'EarlierYearUpdate']).annotate({
      description: 'Pay run type',
    }),
  ),
  calendarType: Schema.optionalKey(CalendarTypeSchema),
  postedDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Posted date time of the pay run' }),
  ),
  paySlips: Schema.optionalKey(Schema.Array(PaySlipSchema)),
})

export type PayRun = Schema.Schema.Type<typeof PayRunSchema>

export const PayRunsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  payRuns: Schema.optionalKey(Schema.Array(PayRunSchema)),
})

export type PayRuns = Schema.Schema.Type<typeof PayRunsSchema>

export const PayRunObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  payRun: Schema.optionalKey(PayRunSchema),
})

export type PayRunObject = Schema.Schema.Type<typeof PayRunObjectSchema>

export const PaySlipObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  paySlip: Schema.optionalKey(PaySlipSchema),
})

export type PaySlipObject = Schema.Schema.Type<typeof PaySlipObjectSchema>

export const PaySlipsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  paySlips: Schema.optionalKey(Schema.Array(PaySlipSchema)),
})

export type PaySlips = Schema.Schema.Type<typeof PaySlipsSchema>

export const AccountSchema = Schema.Struct({
  accountID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for Settings.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['PAYELIABILITY', 'WAGESPAYABLE', 'WAGESEXPENSE', 'BANK']).annotate({
      description: 'The assigned AccountType',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique 3 digit number for each Account' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the Account.' })),
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountsSchema = Schema.Struct({
  accounts: Schema.optionalKey(Schema.Array(AccountSchema)),
})

export type Accounts = Schema.Schema.Type<typeof AccountsSchema>

export const SettingsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  settings: Schema.optionalKey(AccountsSchema),
})

export type Settings = Schema.Schema.Type<typeof SettingsSchema>

export const BankAccountsSchema = Schema.Array(BankAccountSchema)

export type BankAccounts = Schema.Schema.Type<typeof BankAccountsSchema>

export const TrackingCategorySchema = Schema.Struct({
  employeeGroupsTrackingCategoryID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for Employee groups tracking category.',
    }),
  ),
  timesheetTrackingCategoryID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for Timesheet tracking category.',
    }),
  ),
})

export type TrackingCategory = Schema.Schema.Type<typeof TrackingCategorySchema>

export const TrackingCategoriesSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  trackingCategories: Schema.optionalKey(TrackingCategorySchema),
})

export type TrackingCategories = Schema.Schema.Type<typeof TrackingCategoriesSchema>

export const WorkingWeekSchema = Schema.Struct({
  monday: Schema.Number.annotate({ description: 'The number of hours worked on a Monday' }),
  tuesday: Schema.Number.annotate({ description: 'The number of hours worked on a Tuesday' }),
  wednesday: Schema.Number.annotate({ description: 'The number of hours worked on a Wednesday' }),
  thursday: Schema.Number.annotate({ description: 'The number of hours worked on a Thursday' }),
  friday: Schema.Number.annotate({ description: 'The number of hours worked on a Friday' }),
  saturday: Schema.Number.annotate({ description: 'The number of hours worked on a Saturday' }),
  sunday: Schema.Number.annotate({ description: 'The number of hours worked on a Sunday' }),
})

export type WorkingWeek = Schema.Schema.Type<typeof WorkingWeekSchema>

export const WorkingWeeksSchema = Schema.Array(WorkingWeekSchema)

export type WorkingWeeks = Schema.Schema.Type<typeof WorkingWeeksSchema>

export const EmployeeWorkingPatternSchema = Schema.Struct({
  payeeWorkingPatternID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The Xero identifier for for Employee working pattern',
  }),
  effectiveFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The effective date of the corresponding salary and wages' }),
})

export type EmployeeWorkingPattern = Schema.Schema.Type<typeof EmployeeWorkingPatternSchema>

export const EmployeeWorkingPatternsSchema = Schema.Array(EmployeeWorkingPatternSchema)

export type EmployeeWorkingPatterns = Schema.Schema.Type<typeof EmployeeWorkingPatternsSchema>

export const EmployeeWorkingPatternsObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  payeeWorkingPatterns: Schema.optionalKey(EmployeeWorkingPatternsSchema),
})

export type EmployeeWorkingPatternsObject = Schema.Schema.Type<
  typeof EmployeeWorkingPatternsObjectSchema
>

export const EmployeeWorkingPatternWithWorkingWeeksSchema = Schema.Struct({
  payeeWorkingPatternID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The Xero identifier for for Employee working pattern',
  }),
  effectiveFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The effective date of the corresponding salary and wages' }),
  workingWeeks: Schema.optionalKey(WorkingWeeksSchema),
})

export type EmployeeWorkingPatternWithWorkingWeeks = Schema.Schema.Type<
  typeof EmployeeWorkingPatternWithWorkingWeeksSchema
>

export const EmployeeWorkingPatternWithWorkingWeeksRequestSchema = Schema.Struct({
  effectiveFrom: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'The effective date of the corresponding salary and wages' }),
  workingWeeks: WorkingWeeksSchema,
})

export type EmployeeWorkingPatternWithWorkingWeeksRequest = Schema.Schema.Type<
  typeof EmployeeWorkingPatternWithWorkingWeeksRequestSchema
>

export const EmployeeWorkingPatternWithWorkingWeeksObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  payeeWorkingPattern: Schema.optionalKey(EmployeeWorkingPatternWithWorkingWeeksSchema),
})

export type EmployeeWorkingPatternWithWorkingWeeksObject = Schema.Schema.Type<
  typeof EmployeeWorkingPatternWithWorkingWeeksObjectSchema
>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeesSchema),
})

export const postEmployeesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeSchema),
  response: Schema.toStandardSchemaV1(EmployeeObjectSchema),
})

export const getEmployeesEmployeeIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeeObjectSchema),
})

export const putEmployeesEmployeeIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeSchema),
  response: Schema.toStandardSchemaV1(EmployeeObjectSchema),
})

export const postEmployeesEmployeeIDEmploymentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmploymentSchema),
  response: Schema.toStandardSchemaV1(EmploymentObjectSchema),
})

export const getEmployeesEmployeeIDTaxHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeeTaxObjectSchema),
})

export const postEmployeesEmployeeIDTaxHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeTaxSchema),
  response: Schema.toStandardSchemaV1(EmployeeTaxObjectSchema),
})

export const getEmployeesEmployeeIDOpeningBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeeOpeningBalancesObjectSchema),
})

export const postEmployeesEmployeeIDOpeningBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeOpeningBalancesSchema),
  response: Schema.toStandardSchemaV1(EmployeeOpeningBalancesObjectSchema),
})

export const getEmployeesEmployeeIDLeaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeeLeavesSchema),
})

export const postEmployeesEmployeeIDLeaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeLeaveSchema),
  response: Schema.toStandardSchemaV1(EmployeeLeaveObjectSchema),
})

export const putEmployeesEmployeeIDLeaveLeaveIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
      LeaveID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeLeaveSchema),
  response: Schema.toStandardSchemaV1(EmployeeLeaveObjectSchema),
})

export const deleteEmployeesEmployeeIDLeaveLeaveIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
      LeaveID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeeLeaveObjectSchema),
})

export const getEmployeesEmployeeIDLeaveBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeeLeaveBalancesSchema),
})

export const getEmployeesEmployeeIDLeavePeriodsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(LeavePeriodsSchema),
})

export const postEmployeesEmployeeIDLeaveSetupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeLeaveSetupSchema),
  response: Schema.toStandardSchemaV1(EmployeeLeaveSetupObjectSchema),
})

export const getEmployeesEmployeeIDLeaveTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeeLeaveTypesSchema),
})

export const postEmployeesEmployeeIDLeaveTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeLeaveTypeSchema),
  response: Schema.toStandardSchemaV1(EmployeeLeaveTypeObjectSchema),
})

export const getEmployeesEmployeeIDPaymentMethodsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PaymentMethodObjectSchema),
})

export const postEmployeesEmployeeIDPaymentMethodsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentMethodSchema),
  response: Schema.toStandardSchemaV1(PaymentMethodObjectSchema),
})

export const getEmployeesEmployeeIDPayTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeePayTemplatesSchema),
})

export const postEmployeesEmployeeIDPayTemplatesEarningsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EarningsTemplateSchema),
  response: Schema.toStandardSchemaV1(EarningsTemplateObjectSchema),
})

export const putEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
      PayTemplateEarningID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EarningsTemplateSchema),
  response: Schema.toStandardSchemaV1(EarningsTemplateObjectSchema),
})

export const deleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
        PayTemplateEarningID: Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
        }),
      }),
    ),
    header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    response: Schema.toStandardSchemaV1(EarningsTemplateObjectSchema),
  })

export const postEmployeesEmployeeIDPayTemplateEarningsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EarningsTemplatesSchema),
  response: Schema.toStandardSchemaV1(EmployeeEarningsTemplatesSchema),
})

export const getEmployeesEmployeeIDSalaryAndWagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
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
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(SalaryAndWagesSchema),
})

export const postEmployeesEmployeeIDSalaryAndWagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SalaryAndWageSchema),
  response: Schema.toStandardSchemaV1(SalaryAndWageObjectSchema),
})

export const getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
      SalaryAndWagesID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(SalaryAndWagesSchema),
})

export const putEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
      SalaryAndWagesID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SalaryAndWageSchema),
  response: Schema.toStandardSchemaV1(SalaryAndWageObjectSchema),
})

export const deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
      SalaryAndWagesID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(SalaryAndWageObjectSchema),
})

export const getEmployeesEmployeeIDWorkingPatternsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeeWorkingPatternsObjectSchema),
})

export const postEmployeesEmployeeIDWorkingPatternsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeWorkingPatternWithWorkingWeeksRequestSchema),
  response: Schema.toStandardSchemaV1(EmployeeWorkingPatternWithWorkingWeeksObjectSchema),
})

export const getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
      EmployeeWorkingPatternID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeeWorkingPatternWithWorkingWeeksObjectSchema),
})

export const deleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
        }),
        EmployeeWorkingPatternID: Schema.String.check(Schema.isUUID()).annotate({
          jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'],
        }),
      }),
    ),
    header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    response: Schema.toStandardSchemaV1(EmployeeLeaveObjectSchema),
  })

export const getDeductionsHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(DeductionsSchema),
})

export const postDeductionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeductionSchema),
  response: Schema.toStandardSchemaV1(DeductionObjectSchema),
})

export const getDeductionsDeductionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ deductionId: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(DeductionObjectSchema),
})

export const getStatutoryDeductionsHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(StatutoryDeductionsSchema),
})

export const getStatutoryDeductionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(StatutoryDeductionObjectSchema),
})

export const getSuperannuationsHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(SuperannuationsSchema),
})

export const postSuperannuationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BenefitSchema),
  response: Schema.toStandardSchemaV1(SuperannuationObjectSchema),
})

export const getSuperannuationsSuperannuationIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ SuperannuationID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(SuperannuationObjectSchema),
})

export const getEarningsRatesHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EarningsRatesSchema),
})

export const postEarningsRatesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EarningsRateSchema),
  response: Schema.toStandardSchemaV1(EarningsRateObjectSchema),
})

export const getEarningsRatesEarningsRateIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ EarningsRateID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EarningsRateObjectSchema),
})

export const getLeaveTypesHandler = defineHandler({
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
      ActiveOnly: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(LeaveTypesSchema),
})

export const postLeaveTypesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LeaveTypeSchema),
  response: Schema.toStandardSchemaV1(LeaveTypeObjectSchema),
})

export const getLeaveTypesLeaveTypeIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ LeaveTypeID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(LeaveTypeObjectSchema),
})

export const getReimbursementsHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReimbursementsSchema),
})

export const postReimbursementsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReimbursementSchema),
  response: Schema.toStandardSchemaV1(ReimbursementObjectSchema),
})

export const getReimbursementsReimbursementIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ReimbursementID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(ReimbursementObjectSchema),
})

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

export const getPayRunCalendarsHandler = defineHandler({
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
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PayRunCalendarsSchema),
})

export const postPayRunCalendarsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayRunCalendarSchema),
  response: Schema.toStandardSchemaV1(PayRunCalendarObjectSchema),
})

export const getPayRunCalendarsPayrollCalendarIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PayrollCalendarID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PayRunCalendarObjectSchema),
})

export const getPayRunsHandler = defineHandler({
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
      status: Schema.optionalKey(Schema.Literals(['Draft', 'Posted'])),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PayRunsSchema),
})

export const postPayRunsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PayRunSchema),
  response: Schema.toStandardSchemaV1(PayRunObjectSchema),
})

export const getPayRunsPayRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PayRunID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PayRunObjectSchema),
})

export const getPaySlipsHandler = defineHandler({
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
      PayRunID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PaySlipsSchema),
})

export const getPaySlipsPaySlipIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PaySlipID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PaySlipObjectSchema),
})

export const putPaySlipsPaySlipIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PaySlipID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaySlipSchema),
  response: Schema.toStandardSchemaV1(PaySlipObjectSchema),
})

export const getSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(SettingsSchema),
})

export const getSettingsTrackingCategoriesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TrackingCategoriesSchema),
})
