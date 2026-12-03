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
    jsonSchemaExamples: ['123 Main St'],
  }),
  addressLine2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Address line 2 for employee home address',
      jsonSchemaExamples: ['Apt 4'],
    }),
  ),
  city: Schema.String.annotate({
    description: 'Suburb for employee home address',
    jsonSchemaExamples: ['Fulham'],
  }),
  postCode: Schema.String.annotate({
    description: 'PostCode for employee home address',
    jsonSchemaExamples: ['SW6 6EY'],
  }),
  countryName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country of HomeAddress',
      jsonSchemaExamples: ['United Kingdom'],
    }),
  ),
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const NICategoryLetterSchema = Schema.Literals([
  'A',
  'B',
  'C',
  'F',
  'H',
  'I',
  'J',
  'L',
  'M',
  'S',
  'V',
  'X',
  'Z',
  'D',
  'E',
  'K',
  'N',
]).annotate({ description: "The employee's NI Category letter.", jsonSchemaExamples: ['I'] })

export type NICategoryLetter = Schema.Schema.Type<typeof NICategoryLetterSchema>

export const NICategorySchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      niCategory: Schema.optionalKey(Schema.Literals(['F', 'I', 'L', 'S', 'N', 'E', 'D', 'K'])),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['workplacePostcode'].every((key) => key in input))),
  Schema.StructWithRest(Schema.Struct({ niCategory: Schema.optionalKey(Schema.Literal('V')) }), [
    Schema.Record(Schema.String, Schema.Unknown),
  ]).check(
    Schema.makeFilter((input) => ['dateFirstEmployedAsCivilian'].every((key) => key in input)),
  ),
])

export type NICategory = Schema.Schema.Type<typeof NICategorySchema>

export const EmploymentStatusSchema = Schema.Literals([
  'Employee',
  'Worker',
  'Unspecified',
  'OffPayrollWorker',
]).annotate({
  description: 'The employment status of the employee.',
  jsonSchemaExamples: ['Employee'],
})

export type EmploymentStatus = Schema.Schema.Type<typeof EmploymentStatusSchema>

export const ContractTypeSchema = Schema.Literals([
  'FullTime',
  'PartTime',
  'ZeroHour',
  'Unspecified',
]).annotate({ description: 'The contract type of the employee.', jsonSchemaExamples: ['FullTime'] })

export type ContractType = Schema.Schema.Type<typeof ContractTypeSchema>

export const DevelopmentalRoleDetailsSchema = Schema.Struct({
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The start date of the developmental role',
    jsonSchemaExamples: ['2024-12-02'],
  }),
  endDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description: 'The end date of the developmental role',
    jsonSchemaExamples: ['2024-12-02'],
  }),
  developmentalRole: Schema.String.annotate({
    description: 'The developmental role type - "Apprentice" is the only supported role currently',
    jsonSchemaExamples: ['Apprentice'],
  }),
  publicKey: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The public key of the developmental role. Public key is required if the intention is to edit an existing developmental role. If no key is supplied a new developmental role will be created',
    }),
  ),
})

export type DevelopmentalRoleDetails = Schema.Schema.Type<typeof DevelopmentalRoleDetailsSchema>

export const ContractsSchema = Schema.Struct({
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({
    description:
      'The contract start date of the employee. This will be locked once an employee has been paid and cannot be changed (YYYY-MM-DD)',
    jsonSchemaExamples: ['2024-12-02'],
  }),
  employmentStatus: EmploymentStatusSchema,
  contractType: ContractTypeSchema,
  publicKey: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The public key of the contract. Public key is required if the intention is to edit an existing contract. If no key is supplied a new contract will be created',
    }),
  ),
  isFixedTerm: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'describes whether the contract is fixed term (required if trying to create Fixed term contract)',
    }),
  ),
  fixedTermEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The fixed term end date of the employee. Not required if isFixedTerm is false or not provided (required if trying to create Fixed term contract)',
      jsonSchemaExamples: ['2025-11-01'],
    }),
  ),
  developmentalRoleDetails: Schema.optionalKey(DevelopmentalRoleDetailsSchema),
})

export type Contracts = Schema.Schema.Type<typeof ContractsSchema>

export const EmployeeSchema = Schema.Struct({
  employeeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for the employee',
      jsonSchemaExamples: ['d90457c4-f1be-4f2e-b4e3-f766390a7e30'],
    }),
  ),
  title: Schema.String.annotate({
    description: 'Title of the employee',
    jsonSchemaExamples: ['Mrs'],
  }),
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
  gender: Schema.Literals(['M', 'F']).annotate({
    description: 'The employee’s gender',
    jsonSchemaExamples: ['F'],
  }),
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
  niCategory: Schema.optionalKey(NICategoryLetterSchema.annotate({ jsonSchemaDeprecated: true })),
  niCategories: Schema.optionalKey(
    Schema.Array(NICategorySchema).annotate({ description: "The employee's NI categories" }),
  ),
  nationalInsuranceNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'National insurance number of the employee',
      jsonSchemaExamples: ['AB123456C'],
    }),
  ),
  isOffPayrollWorker: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the employee is an off payroll worker' }),
  ),
  contracts: Schema.optionalKey(
    Schema.Array(ContractsSchema).annotate({ description: "The employee's contracts" }),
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
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Start date of the employment (YYYY-MM-DD)' }),
  employeeNumber: Schema.String.annotate({
    description: 'The employment number of the employee',
    jsonSchemaExamples: [7],
  }),
  niCategory: Schema.optionalKey(NICategoryLetterSchema.annotate({ jsonSchemaDeprecated: true })),
  niCategories: Schema.Array(NICategorySchema).annotate({
    description: "The employee's NI categories",
  }),
  contracts: Schema.optionalKey(
    Schema.Array(ContractsSchema).annotate({ description: "The employee's contracts" }),
  ),
})

export type Employment = Schema.Schema.Type<typeof EmploymentSchema>

export const EmploymentObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  employment: Schema.optionalKey(EmploymentSchema),
})

export type EmploymentObject = Schema.Schema.Type<typeof EmploymentObjectSchema>

export const EmployeeTaxSchema = Schema.Struct({
  starterType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Starter type.',
      jsonSchemaExamples: ['New Employee with P45'],
    }),
  ),
  starterDeclaration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Starter declaration.',
      jsonSchemaExamples: ['B.) This is currently their only job'],
    }),
  ),
  taxCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Tax code.', jsonSchemaExamples: ['1185L'] }),
  ),
  w1M1: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Describes whether the tax settings is W1M1' }),
  ),
  previousTaxablePay: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The previous taxable pay' }),
  ),
  previousTaxPaid: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The tax amount previously paid' }),
  ),
  studentLoanDeduction: Schema.optionalKey(
    Schema.String.annotate({
      description: "The employee's student loan deduction type",
      jsonSchemaExamples: ['Plan Type 2'],
    }),
  ),
  hasPostGraduateLoans: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Describes whether the employee has post graduate loans',
    }),
  ),
  isDirector: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Describes whether the employee is director' }),
  ),
  directorshipStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'The directorship start date' }),
  ),
  nicCalculationMethod: Schema.optionalKey(
    Schema.String.annotate({
      description: 'NICs calculation method',
      jsonSchemaExamples: ['Annualized'],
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

export const EmployeeOpeningBalancesSchema = Schema.Struct({
  statutoryAdoptionPay: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
    }),
  ),
  statutoryMaternityPay: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
    }),
  ),
  statutoryPaternityPay: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
    }),
  ),
  statutorySharedParentalPay: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
    }),
  ),
  statutorySickPay: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
    }),
  ),
  priorEmployeeNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The unique employee number issued by the employee's former employer",
    }),
  ),
})

export type EmployeeOpeningBalances = Schema.Schema.Type<typeof EmployeeOpeningBalancesSchema>

export const EmployeeOpeningBalancesObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  openingBalances: Schema.optionalKey(EmployeeOpeningBalancesSchema),
})

export type EmployeeOpeningBalancesObject = Schema.Schema.Type<
  typeof EmployeeOpeningBalancesObjectSchema
>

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
  periodStatus: Schema.optionalKey(
    Schema.Literals(['Approved', 'Completed']).annotate({ description: 'Period Status' }),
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
    Schema.Literals([
      'Sick',
      'Adoption',
      'Maternity',
      'Paternity',
      'Sharedparental',
      'Bereavement',
      'NeonatalCare',
    ]).annotate({ description: 'The type of statutory leave' }),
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
    Schema.Literals([
      'Sick',
      'Adoption',
      'Maternity',
      'Paternity',
      'Sharedparental',
      'Bereavement',
      'NeonatalCare',
      'BereavementNire',
    ]).annotate({ description: 'The category of statutory leave' }),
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
  leaveTypeID: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The Xero identifier for leave type',
  }),
  scheduleOfAccrual: Schema.Literals([
    'BeginningOfCalendarYear',
    'OnAnniversaryDate',
    'EachPayPeriod',
    'OnHourWorked',
  ]).annotate({ description: 'The schedule of accrual' }),
  hoursAccruedAnnually: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of hours accrued for the leave annually. This is 0 when the scheduleOfAccrual chosen is "OnHourWorked"',
    }),
  ),
  maximumToAccrue: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The maximum number of hours that can be accrued for the leave',
    }),
  ),
  openingBalance: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The initial number of hours assigned when the leave was added to the employee',
    }),
  ),
  rateAccruedHourly: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of hours added to the leave balance for every hour worked by the employee. This is normally 0, unless the scheduleOfAccrual chosen is "OnHourWorked"',
    }),
  ),
  scheduleOfAccrualDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description:
        'The date when an employee becomes entitled to their accrual. Only applicable when scheduleOfAccrual is "OnAnniversaryDate"',
      jsonSchemaExamples: ['2024-04-01'],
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
  earningTemplates: Schema.optionalKey(EarningsTemplatesSchema),
})

export type EmployeePayTemplates = Schema.Schema.Type<typeof EmployeePayTemplatesSchema>

export const EarningsTemplateObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  earningTemplate: Schema.optionalKey(EarningsTemplateSchema),
})

export type EarningsTemplateObject = Schema.Schema.Type<typeof EarningsTemplateObjectSchema>

export const BenefitSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'unique identifier in Xero' }),
  ),
  name: Schema.String.annotate({ description: 'Name of the employer pension' }),
  category: Schema.Literals(['StakeholderPension', 'Other']).annotate({
    description: 'Category type of the employer pension',
  }),
  liabilityAccountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero identifier for Liability Account',
  }),
  expenseAccountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero identifier for Expense Account',
  }),
  standardAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Standard amount of the employer pension' }),
  ),
  percentage: Schema.Number.annotate({
    description: 'Percentage of gross of the employer pension',
  }),
  calculationType: Schema.Literals(['FixedAmount', 'PercentageOfGross']).annotate({
    description: 'Calculation Type of the employer pension (FixedAmount or PercentageOfGross).',
  }),
  currentRecord: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of a record is active or not.' }),
  ),
  subjectToNIC: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of subject To NIC' }),
  ),
  subjectToPension: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of subject To pension' }),
  ),
  subjectToTax: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of subject To Tax' }),
  ),
  isCalculatingOnQualifyingEarnings: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of calculating on qualifying earnings' }),
  ),
  showBalanceToEmployee: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'display the balance to employee' }),
  ),
})

export type Benefit = Schema.Schema.Type<typeof BenefitSchema>

export const BenefitsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  benefits: Schema.optionalKey(Schema.Array(BenefitSchema)),
})

export type Benefits = Schema.Schema.Type<typeof BenefitsSchema>

export const BenefitObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  benefit: Schema.optionalKey(BenefitSchema),
})

export type BenefitObject = Schema.Schema.Type<typeof BenefitObjectSchema>

export const DeductionSchema = Schema.Struct({
  deductionId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for Deduction',
    }),
  ),
  deductionName: Schema.String.annotate({ description: 'Name of the deduction' }),
  deductionCategory: Schema.optionalKey(
    Schema.Literals([
      'CapitalContributions',
      'ChildCareVoucher',
      'MakingGood',
      'PostgraduateLoanDeductions',
      'PrivateUsePayments',
      'SalarySacrifice',
      'StakeholderPension',
      'StakeholderPensionPostTax',
      'StudentLoanDeductions',
      'UkOther',
    ]).annotate({ description: 'Deduction Category type' }),
  ),
  liabilityAccountId: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Xero identifier for Liability Account',
  }),
  currentRecord: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of a record is active or not.' }),
  ),
  standardAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Standard amount of the deduction' }),
  ),
  reducesSuperLiability: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of reduces super liability' }),
  ),
  reducesTaxLiability: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of reduces tax liability' }),
  ),
  calculationType: Schema.optionalKey(
    Schema.Literals(['FixedAmount', 'PercentageOfGross']).annotate({
      description: 'determine the calculation type whether fixed amount or percentage of gross',
    }),
  ),
  percentage: Schema.optionalKey(Schema.Number.annotate({ description: 'Percentage of gross' })),
  subjectToNIC: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of subject To NIC' }),
  ),
  subjectToTax: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of subject To Tax' }),
  ),
  isReducedByBasicRate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Identifier of reduced by basic rate applicable or not',
    }),
  ),
  applyToPensionCalculations: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier for apply to pension calculations' }),
  ),
  isCalculatingOnQualifyingEarnings: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of calculating on qualifying earnings' }),
  ),
  isPension: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifier of applicable for pension or not' }),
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
  'AdditionalStudentLoan',
  'ChildSupport',
  'CourtFines',
  'Creditor',
  'FederalLevy',
  'InlandRevenueArrears',
  'KiwiSaver',
  'MsdRepayments',
  'NonPriorityOrder',
  'PriorityOrder',
  'TableBased',
  'StudentLoan',
  'VoluntaryStudentLoan',
  'USChildSupport',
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

export const StatutoryDeductionsSchema = Schema.Array(StatutoryDeductionSchema)

export type StatutoryDeductions = Schema.Schema.Type<typeof StatutoryDeductionsSchema>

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
    'BackPay',
    'Bonus',
    'Commission',
    'LumpSum',
    'OtherEarnings',
    'OvertimeEarnings',
    'RegularEarnings',
    'StatutoryAdoptionPay',
    'StatutoryAdoptionPayNonPensionable',
    'StatutoryBereavementPay',
    'StatutoryMaternityPay',
    'StatutoryMaternityPayNonPensionable',
    'StatutoryPaternityPay',
    'StatutoryPaternityPayNonPensionable',
    'StatutoryParentalBereavementPayNonPensionable',
    'StatutorySharedParentalPay',
    'StatutorySharedParentalPayNonPensionable',
    'StatutorySickPay',
    'StatutorySickPayNonPensionable',
    'TipsNonDirect',
    'TipsDirect',
    'TerminationPay',
    'StatutoryNeonatalCarePay',
    'StatutoryNeonatalCarePayNonPensionable',
    'StatutoryBereavementPayNorthernIreland',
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
  leaveID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for the leave',
    }),
  ),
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
  isStatutoryLeave: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Shows whether the leave type is a statutory leave type or not',
    }),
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

export const PayRunCalendarSchema = Schema.Struct({
  payrollCalendarID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero unique identifier for the payroll calendar',
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of the calendar' }),
  calendarType: Schema.Literals([
    'Weekly',
    'Fortnightly',
    'FourWeekly',
    'Monthly',
    'Annual',
    'Quarterly',
  ]).annotate({ description: 'Type of the calendar' }),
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
})

export type BankAccount = Schema.Schema.Type<typeof BankAccountSchema>

export const PaymentMethodSchema = Schema.Struct({
  paymentMethod: Schema.Literals(['Cheque', 'Electronically', 'Manual']).annotate({
    description: 'The payment method code',
  }),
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
  numberOfUnitsPerDay: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The Number of Units per day for the corresponding salary and wages',
    }),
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
})

export type EarningsLine = Schema.Schema.Type<typeof EarningsLineSchema>

export const EarningsLinesSchema = Schema.Array(EarningsLineSchema)

export type EarningsLines = Schema.Schema.Type<typeof EarningsLinesSchema>

export const LeaveEarningsLineSchema = Schema.Struct({
  earningsRateID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll leave earnings rate',
    }),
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
})

export type LeaveEarningsLine = Schema.Schema.Type<typeof LeaveEarningsLineSchema>

export const LeaveEarningsLinesSchema = Schema.Array(LeaveEarningsLineSchema)

export type LeaveEarningsLines = Schema.Schema.Type<typeof LeaveEarningsLinesSchema>

export const TimesheetEarningsLineSchema = Schema.Struct({
  earningsRateID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll timesheet earnings rate',
    }),
  ),
  ratePerUnit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Rate per unit for timesheet earnings line' }),
  ),
  numberOfUnits: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Timesheet earnings number of units' }),
  ),
  fixedAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Timesheet earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the timesheet earnings line.' }),
  ),
  isLinkedToTimesheet: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Identifies if the timesheet earnings is taken from the timesheet. False for leave earnings line',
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

export const BenefitLineSchema = Schema.Struct({
  benefitTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll benefit type',
    }),
  ),
  displayName: Schema.optionalKey(Schema.String.annotate({ description: 'Benefit display name' })),
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount of the benefit line.' }),
  ),
  fixedAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Benefit fixed amount' })),
  percentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Benefit rate percentage' }),
  ),
})

export type BenefitLine = Schema.Schema.Type<typeof BenefitLineSchema>

export const BenefitLinesSchema = Schema.Array(BenefitLineSchema)

export type BenefitLines = Schema.Schema.Type<typeof BenefitLinesSchema>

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
  isEmployerTax: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Identifies if the amount is paid for by the employee or employer. True if employer pays the tax',
    }),
  ),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'The amount of the tax line' })),
  globalTaxTypeID: Schema.optionalKey(Schema.String.annotate({ description: 'Tax type ID' })),
  manualAdjustment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Identifies if the tax line is a manual adjustment' }),
  ),
})

export type TaxLine = Schema.Schema.Type<typeof TaxLineSchema>

export const TaxLinesSchema = Schema.Array(TaxLineSchema)

export type TaxLines = Schema.Schema.Type<typeof TaxLinesSchema>

export const CourtOrderLineSchema = Schema.Struct({
  courtOrderTypeID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Xero identifier for payroll court order type',
    }),
  ),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount' })),
})

export type CourtOrderLine = Schema.Schema.Type<typeof CourtOrderLineSchema>

export const CourtOrderLinesSchema = Schema.Array(CourtOrderLineSchema)

export type CourtOrderLines = Schema.Schema.Type<typeof CourtOrderLinesSchema>

export const PayslipSchema = Schema.Struct({
  paySlipID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for a Payslip',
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
      description: 'Total earnings before any deductions. Same as gross earnings for UK.',
    }),
  ),
  grossEarnings: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total earnings before any deductions. Same as total earnings for UK.',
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
  totalCourtOrders: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Total amounts required by law to subtract from the employee's earnings",
    }),
  ),
  totalBenefits: Schema.optionalKey(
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
  benefitLines: Schema.optionalKey(BenefitLinesSchema),
  paymentLines: Schema.optionalKey(PaymentLinesSchema),
  employeeTaxLines: Schema.optionalKey(TaxLinesSchema),
  employerTaxLines: Schema.optionalKey(TaxLinesSchema),
  courtOrderLines: Schema.optionalKey(CourtOrderLinesSchema),
})

export type Payslip = Schema.Schema.Type<typeof PayslipSchema>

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
  calendarType: Schema.optionalKey(
    Schema.Literals([
      'Weekly',
      'Fortnightly',
      'FourWeekly',
      'Monthly',
      'Annual',
      'Quarterly',
    ]).annotate({ description: 'Calendar type of the pay run' }),
  ),
  postedDateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Posted date time of the pay run' }),
  ),
  paySlips: Schema.optionalKey(Schema.Array(PayslipSchema)),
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

export const PayslipObjectSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  paySlip: Schema.optionalKey(PayslipSchema),
})

export type PayslipObject = Schema.Schema.Type<typeof PayslipObjectSchema>

export const PayslipsSchema = Schema.Struct({
  pagination: Schema.optionalKey(PaginationSchema),
  problem: Schema.optionalKey(ProblemSchema),
  paySlips: Schema.optionalKey(Schema.Array(PayslipSchema)),
})

export type Payslips = Schema.Schema.Type<typeof PayslipsSchema>

export const AccountSchema = Schema.Struct({
  accountID: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The Xero identifier for Settings.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'BANK',
      'EMPLOYERSNIC',
      'NICLIABILITY',
      'PAYEECONTRIBUTION',
      'PAYELIABILITY',
      'WAGESPAYABLE',
      'WAGESEXPENSE',
    ]).annotate({ description: 'The assigned AccountType' }),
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

export const getEmployeesEmployeeIDUkopeningbalancesHandler = defineHandler({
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

export const putEmployeesEmployeeIDUkopeningbalancesHandler = defineHandler({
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

export const postEmployeesEmployeeIDUkopeningbalancesHandler = defineHandler({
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

export const getEmployeesEmployeeIDLeaveLeaveIDHandler = defineHandler({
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

export const getEmployeesEmployeeIDStatutoryLeaveBalanceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      LeaveType: Schema.optionalKey(Schema.String),
      AsOfDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeeStatutoryLeaveBalanceObjectSchema),
})

export const getEmployeesEmployeeIDLeavePeriodsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['00000000-0000-0000-0000-000000000000'],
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
  response: Schema.toStandardSchemaV1(EmployeePayTemplateObjectSchema),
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
  })

export const postEmployeesEmployeeIDPaytemplateearningsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(EmployeePayTemplatesSchema),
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
})

export const getStatutoryLeavesSummaryEmployeeIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmployeeID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      activeOnly: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(EmployeeStatutoryLeavesSummariesSchema),
})

export const postStatutoryLeavesSickHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmployeeStatutorySickLeaveSchema),
  response: Schema.toStandardSchemaV1(EmployeeStatutorySickLeaveObjectSchema),
})

export const getStatutoryLeavesSickStatutorySickLeaveIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      StatutorySickLeaveID: Schema.String.check(Schema.isUUID()).annotate({
        jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EmployeeStatutorySickLeaveObjectSchema),
})

export const getBenefitsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(BenefitsSchema),
})

export const postBenefitsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'xero-tenant-id': Schema.String,
      'idempotency-key': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BenefitSchema),
  response: Schema.toStandardSchemaV1(BenefitObjectSchema),
})

export const getBenefitsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(BenefitObjectSchema),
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

export const getEarningsOrdersHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(EarningsOrdersSchema),
})

export const getEarningsOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EarningsOrderObjectSchema),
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

export const getPayRunCalendarsPayRunCalendarIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PayRunCalendarID: Schema.String.check(Schema.isUUID()) }),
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

export const getPayRunsPayRunIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PayRunID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PayRunObjectSchema),
})

export const getPayslipsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(PayslipsSchema),
})

export const getPayslipsPayslipIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ PayslipID: Schema.String.check(Schema.isUUID()) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(PayslipObjectSchema),
})

export const getSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(SettingsSchema),
})

export const getSettingsTrackingCategoriesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  response: Schema.toStandardSchemaV1(TrackingCategoriesSchema),
})
