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
      examples: ['123 Main St'],
    }),
    addressLine2: Type.Optional(
      Type.String({ description: 'Address line 2 for employee home address', examples: ['Apt 4'] }),
    ),
    city: Type.String({ description: 'Suburb for employee home address', examples: ['Fulham'] }),
    postCode: Type.String({
      description: 'PostCode for employee home address',
      examples: ['SW6 6EY'],
    }),
    countryName: Type.Optional(
      Type.String({ description: 'Country of HomeAddress', examples: ['United Kingdom'] }),
    ),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const NICategoryLetterSchema = Type.Union(
  [
    Type.Literal('A'),
    Type.Literal('B'),
    Type.Literal('C'),
    Type.Literal('F'),
    Type.Literal('H'),
    Type.Literal('I'),
    Type.Literal('J'),
    Type.Literal('L'),
    Type.Literal('M'),
    Type.Literal('S'),
    Type.Literal('V'),
    Type.Literal('X'),
    Type.Literal('Z'),
    Type.Literal('D'),
    Type.Literal('E'),
    Type.Literal('K'),
    Type.Literal('N'),
  ],
  { ref: 'NICategoryLetter', description: "The employee's NI Category letter.", examples: ['I'] },
)

export type NICategoryLetter = Static<typeof NICategoryLetterSchema>

export const NICategorySchema = Type.Union(
  [
    Type.Object({
      niCategory: Type.Optional(
        Type.Union([
          Type.Literal('F'),
          Type.Literal('I'),
          Type.Literal('L'),
          Type.Literal('S'),
          Type.Literal('N'),
          Type.Literal('E'),
          Type.Literal('D'),
          Type.Literal('K'),
        ]),
      ),
      workplacePostcode: Type.Unknown(),
    }),
    Type.Object({
      niCategory: Type.Optional(Type.Literal('V')),
      dateFirstEmployedAsCivilian: Type.Unknown(),
    }),
  ],
  { ref: 'NICategory' },
)

export type NICategory = Static<typeof NICategorySchema>

export const EmploymentStatusSchema = Type.Union(
  [
    Type.Literal('Employee'),
    Type.Literal('Worker'),
    Type.Literal('Unspecified'),
    Type.Literal('OffPayrollWorker'),
  ],
  {
    ref: 'EmploymentStatus',
    description: 'The employment status of the employee.',
    examples: ['Employee'],
  },
)

export type EmploymentStatus = Static<typeof EmploymentStatusSchema>

export const ContractTypeSchema = Type.Union(
  [
    Type.Literal('FullTime'),
    Type.Literal('PartTime'),
    Type.Literal('ZeroHour'),
    Type.Literal('Unspecified'),
  ],
  {
    ref: 'ContractType',
    description: 'The contract type of the employee.',
    examples: ['FullTime'],
  },
)

export type ContractType = Static<typeof ContractTypeSchema>

export const DevelopmentalRoleDetailsSchema = Type.Object(
  {
    startDate: Type.String({
      format: 'date',
      description: 'The start date of the developmental role',
      examples: ['2024-12-02'],
    }),
    endDate: Type.String({
      format: 'date',
      description: 'The end date of the developmental role',
      examples: ['2024-12-02'],
    }),
    developmentalRole: Type.String({
      description:
        'The developmental role type - "Apprentice" is the only supported role currently',
      examples: ['Apprentice'],
    }),
    publicKey: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The public key of the developmental role. Public key is required if the intention is to edit an existing developmental role. If no key is supplied a new developmental role will be created',
      }),
    ),
  },
  { ref: 'DevelopmentalRoleDetails' },
)

export type DevelopmentalRoleDetails = Static<typeof DevelopmentalRoleDetailsSchema>

export const ContractsSchema = Type.Object(
  {
    startDate: Type.String({
      format: 'date',
      description:
        'The contract start date of the employee. This will be locked once an employee has been paid and cannot be changed (YYYY-MM-DD)',
      examples: ['2024-12-02'],
    }),
    employmentStatus: EmploymentStatusSchema,
    contractType: ContractTypeSchema,
    publicKey: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The public key of the contract. Public key is required if the intention is to edit an existing contract. If no key is supplied a new contract will be created',
      }),
    ),
    isFixedTerm: Type.Optional(
      Type.Boolean({
        description:
          'describes whether the contract is fixed term (required if trying to create Fixed term contract)',
      }),
    ),
    fixedTermEndDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The fixed term end date of the employee. Not required if isFixedTerm is false or not provided (required if trying to create Fixed term contract)',
        examples: ['2025-11-01'],
      }),
    ),
    developmentalRoleDetails: Type.Optional(DevelopmentalRoleDetailsSchema),
  },
  { ref: 'Contracts' },
)

export type Contracts = Static<typeof ContractsSchema>

export const EmployeeSchema = Type.Object(
  {
    employeeID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero unique identifier for the employee',
        examples: ['d90457c4-f1be-4f2e-b4e3-f766390a7e30'],
      }),
    ),
    title: Type.String({ description: 'Title of the employee', examples: ['Mrs'] }),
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
    gender: Type.Union([Type.Literal('M'), Type.Literal('F')], {
      description: 'The employee’s gender',
      examples: ['F'],
    }),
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
    niCategory: Type.Optional(NICategoryLetterSchema),
    niCategories: Type.Optional(
      Type.Array(NICategorySchema, { description: "The employee's NI categories" }),
    ),
    nationalInsuranceNumber: Type.Optional(
      Type.String({
        description: 'National insurance number of the employee',
        examples: ['AB123456C'],
      }),
    ),
    isOffPayrollWorker: Type.Optional(
      Type.Boolean({ description: 'Whether the employee is an off payroll worker' }),
    ),
    contracts: Type.Optional(
      Type.Array(ContractsSchema, { description: "The employee's contracts" }),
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
    startDate: Type.String({
      format: 'date',
      description: 'Start date of the employment (YYYY-MM-DD)',
    }),
    employeeNumber: Type.String({
      description: 'The employment number of the employee',
      examples: [7],
    }),
    niCategory: Type.Optional(NICategoryLetterSchema),
    niCategories: Type.Array(NICategorySchema, { description: "The employee's NI categories" }),
    contracts: Type.Optional(
      Type.Array(ContractsSchema, { description: "The employee's contracts" }),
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

export const EmployeeTaxSchema = Type.Object(
  {
    starterType: Type.Optional(
      Type.String({ description: 'The Starter type.', examples: ['New Employee with P45'] }),
    ),
    starterDeclaration: Type.Optional(
      Type.String({
        description: 'Starter declaration.',
        examples: ['B.) This is currently their only job'],
      }),
    ),
    taxCode: Type.Optional(Type.String({ description: 'The Tax code.', examples: ['1185L'] })),
    w1M1: Type.Optional(
      Type.Boolean({ description: 'Describes whether the tax settings is W1M1' }),
    ),
    previousTaxablePay: Type.Optional(Type.Number({ description: 'The previous taxable pay' })),
    previousTaxPaid: Type.Optional(Type.Number({ description: 'The tax amount previously paid' })),
    studentLoanDeduction: Type.Optional(
      Type.String({
        description: "The employee's student loan deduction type",
        examples: ['Plan Type 2'],
      }),
    ),
    hasPostGraduateLoans: Type.Optional(
      Type.Boolean({ description: 'Describes whether the employee has post graduate loans' }),
    ),
    isDirector: Type.Optional(
      Type.Boolean({ description: 'Describes whether the employee is director' }),
    ),
    directorshipStartDate: Type.Optional(
      Type.String({ format: 'date', description: 'The directorship start date' }),
    ),
    nicCalculationMethod: Type.Optional(
      Type.String({ description: 'NICs calculation method', examples: ['Annualized'] }),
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

export const EmployeeOpeningBalancesSchema = Type.Object(
  {
    statutoryAdoptionPay: Type.Optional(
      Type.Number({
        description:
          'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
      }),
    ),
    statutoryMaternityPay: Type.Optional(
      Type.Number({
        description:
          'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
      }),
    ),
    statutoryPaternityPay: Type.Optional(
      Type.Number({
        description:
          'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
      }),
    ),
    statutorySharedParentalPay: Type.Optional(
      Type.Number({
        description:
          'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
      }),
    ),
    statutorySickPay: Type.Optional(
      Type.Number({
        description:
          'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
      }),
    ),
    priorEmployeeNumber: Type.Optional(
      Type.Number({
        description: "The unique employee number issued by the employee's former employer",
      }),
    ),
  },
  { ref: 'EmployeeOpeningBalances' },
)

export type EmployeeOpeningBalances = Static<typeof EmployeeOpeningBalancesSchema>

export const EmployeeOpeningBalancesObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    openingBalances: Type.Optional(EmployeeOpeningBalancesSchema),
  },
  { ref: 'EmployeeOpeningBalancesObject' },
)

export type EmployeeOpeningBalancesObject = Static<typeof EmployeeOpeningBalancesObjectSchema>

export const LeavePeriodSchema = Type.Object(
  {
    periodStartDate: Type.Optional(
      Type.String({ format: 'date', description: 'The Pay Period Start Date (YYYY-MM-DD)' }),
    ),
    periodEndDate: Type.Optional(
      Type.String({ format: 'date', description: 'The Pay Period End Date (YYYY-MM-DD)' }),
    ),
    numberOfUnits: Type.Optional(Type.Number({ description: 'The Number of Units for the leave' })),
    periodStatus: Type.Optional(
      Type.Union([Type.Literal('Approved'), Type.Literal('Completed')], {
        description: 'Period Status',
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
          Type.Literal('Bereavement'),
          Type.Literal('NeonatalCare'),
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
          Type.Literal('Bereavement'),
          Type.Literal('NeonatalCare'),
          Type.Literal('BereavementNire'),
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
    leaveTypeID: Type.String({ format: 'uuid', description: 'The Xero identifier for leave type' }),
    scheduleOfAccrual: Type.Union(
      [
        Type.Literal('BeginningOfCalendarYear'),
        Type.Literal('OnAnniversaryDate'),
        Type.Literal('EachPayPeriod'),
        Type.Literal('OnHourWorked'),
      ],
      { description: 'The schedule of accrual' },
    ),
    hoursAccruedAnnually: Type.Optional(
      Type.Number({
        description:
          'The number of hours accrued for the leave annually. This is 0 when the scheduleOfAccrual chosen is "OnHourWorked"',
      }),
    ),
    maximumToAccrue: Type.Optional(
      Type.Number({ description: 'The maximum number of hours that can be accrued for the leave' }),
    ),
    openingBalance: Type.Optional(
      Type.Number({
        description:
          'The initial number of hours assigned when the leave was added to the employee',
      }),
    ),
    rateAccruedHourly: Type.Optional(
      Type.Number({
        description:
          'The number of hours added to the leave balance for every hour worked by the employee. This is normally 0, unless the scheduleOfAccrual chosen is "OnHourWorked"',
      }),
    ),
    scheduleOfAccrualDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'The date when an employee becomes entitled to their accrual. Only applicable when scheduleOfAccrual is "OnAnniversaryDate"',
        examples: ['2024-04-01'],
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
    earningTemplates: Type.Optional(EarningsTemplatesSchema),
  },
  { ref: 'EmployeePayTemplates' },
)

export type EmployeePayTemplates = Static<typeof EmployeePayTemplatesSchema>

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
    id: Type.Optional(Type.String({ format: 'uuid', description: 'unique identifier in Xero' })),
    name: Type.String({ description: 'Name of the employer pension' }),
    category: Type.Union([Type.Literal('StakeholderPension'), Type.Literal('Other')], {
      description: 'Category type of the employer pension',
    }),
    liabilityAccountId: Type.String({
      format: 'uuid',
      description: 'Xero identifier for Liability Account',
    }),
    expenseAccountId: Type.String({
      format: 'uuid',
      description: 'Xero identifier for Expense Account',
    }),
    standardAmount: Type.Optional(
      Type.Number({ description: 'Standard amount of the employer pension' }),
    ),
    percentage: Type.Number({ description: 'Percentage of gross of the employer pension' }),
    calculationType: Type.Union([Type.Literal('FixedAmount'), Type.Literal('PercentageOfGross')], {
      description: 'Calculation Type of the employer pension (FixedAmount or PercentageOfGross).',
    }),
    currentRecord: Type.Optional(
      Type.Boolean({ description: 'Identifier of a record is active or not.' }),
    ),
    subjectToNIC: Type.Optional(Type.Boolean({ description: 'Identifier of subject To NIC' })),
    subjectToPension: Type.Optional(
      Type.Boolean({ description: 'Identifier of subject To pension' }),
    ),
    subjectToTax: Type.Optional(Type.Boolean({ description: 'Identifier of subject To Tax' })),
    isCalculatingOnQualifyingEarnings: Type.Optional(
      Type.Boolean({ description: 'Identifier of calculating on qualifying earnings' }),
    ),
    showBalanceToEmployee: Type.Optional(
      Type.Boolean({ description: 'display the balance to employee' }),
    ),
  },
  { ref: 'Benefit' },
)

export type Benefit = Static<typeof BenefitSchema>

export const BenefitsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    benefits: Type.Optional(Type.Array(BenefitSchema)),
  },
  { ref: 'Benefits' },
)

export type Benefits = Static<typeof BenefitsSchema>

export const BenefitObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    benefit: Type.Optional(BenefitSchema),
  },
  { ref: 'BenefitObject' },
)

export type BenefitObject = Static<typeof BenefitObjectSchema>

export const DeductionSchema = Type.Object(
  {
    deductionId: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for Deduction' }),
    ),
    deductionName: Type.String({ description: 'Name of the deduction' }),
    deductionCategory: Type.Optional(
      Type.Union(
        [
          Type.Literal('CapitalContributions'),
          Type.Literal('ChildCareVoucher'),
          Type.Literal('MakingGood'),
          Type.Literal('PostgraduateLoanDeductions'),
          Type.Literal('PrivateUsePayments'),
          Type.Literal('SalarySacrifice'),
          Type.Literal('StakeholderPension'),
          Type.Literal('StakeholderPensionPostTax'),
          Type.Literal('StudentLoanDeductions'),
          Type.Literal('UkOther'),
        ],
        { description: 'Deduction Category type' },
      ),
    ),
    liabilityAccountId: Type.String({
      format: 'uuid',
      description: 'Xero identifier for Liability Account',
    }),
    currentRecord: Type.Optional(
      Type.Boolean({ description: 'Identifier of a record is active or not.' }),
    ),
    standardAmount: Type.Optional(Type.Number({ description: 'Standard amount of the deduction' })),
    reducesSuperLiability: Type.Optional(
      Type.Boolean({ description: 'Identifier of reduces super liability' }),
    ),
    reducesTaxLiability: Type.Optional(
      Type.Boolean({ description: 'Identifier of reduces tax liability' }),
    ),
    calculationType: Type.Optional(
      Type.Union([Type.Literal('FixedAmount'), Type.Literal('PercentageOfGross')], {
        description: 'determine the calculation type whether fixed amount or percentage of gross',
      }),
    ),
    percentage: Type.Optional(Type.Number({ description: 'Percentage of gross' })),
    subjectToNIC: Type.Optional(Type.Boolean({ description: 'Identifier of subject To NIC' })),
    subjectToTax: Type.Optional(Type.Boolean({ description: 'Identifier of subject To Tax' })),
    isReducedByBasicRate: Type.Optional(
      Type.Boolean({ description: 'Identifier of reduced by basic rate applicable or not' }),
    ),
    applyToPensionCalculations: Type.Optional(
      Type.Boolean({ description: 'Identifier for apply to pension calculations' }),
    ),
    isCalculatingOnQualifyingEarnings: Type.Optional(
      Type.Boolean({ description: 'Identifier of calculating on qualifying earnings' }),
    ),
    isPension: Type.Optional(
      Type.Boolean({ description: 'Identifier of applicable for pension or not' }),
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
    Type.Literal('AdditionalStudentLoan'),
    Type.Literal('ChildSupport'),
    Type.Literal('CourtFines'),
    Type.Literal('Creditor'),
    Type.Literal('FederalLevy'),
    Type.Literal('InlandRevenueArrears'),
    Type.Literal('KiwiSaver'),
    Type.Literal('MsdRepayments'),
    Type.Literal('NonPriorityOrder'),
    Type.Literal('PriorityOrder'),
    Type.Literal('TableBased'),
    Type.Literal('StudentLoan'),
    Type.Literal('VoluntaryStudentLoan'),
    Type.Literal('USChildSupport'),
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

export const StatutoryDeductionsSchema = Type.Array(StatutoryDeductionSchema, {
  ref: 'StatutoryDeductions',
})

export type StatutoryDeductions = Static<typeof StatutoryDeductionsSchema>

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
        Type.Literal('BackPay'),
        Type.Literal('Bonus'),
        Type.Literal('Commission'),
        Type.Literal('LumpSum'),
        Type.Literal('OtherEarnings'),
        Type.Literal('OvertimeEarnings'),
        Type.Literal('RegularEarnings'),
        Type.Literal('StatutoryAdoptionPay'),
        Type.Literal('StatutoryAdoptionPayNonPensionable'),
        Type.Literal('StatutoryBereavementPay'),
        Type.Literal('StatutoryMaternityPay'),
        Type.Literal('StatutoryMaternityPayNonPensionable'),
        Type.Literal('StatutoryPaternityPay'),
        Type.Literal('StatutoryPaternityPayNonPensionable'),
        Type.Literal('StatutoryParentalBereavementPayNonPensionable'),
        Type.Literal('StatutorySharedParentalPay'),
        Type.Literal('StatutorySharedParentalPayNonPensionable'),
        Type.Literal('StatutorySickPay'),
        Type.Literal('StatutorySickPayNonPensionable'),
        Type.Literal('TipsNonDirect'),
        Type.Literal('TipsDirect'),
        Type.Literal('TerminationPay'),
        Type.Literal('StatutoryNeonatalCarePay'),
        Type.Literal('StatutoryNeonatalCarePayNonPensionable'),
        Type.Literal('StatutoryBereavementPayNorthernIreland'),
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
    leaveID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero unique identifier for the leave' }),
    ),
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
    isStatutoryLeave: Type.Optional(
      Type.Boolean({
        description: 'Shows whether the leave type is a statutory leave type or not',
      }),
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

export const PayRunCalendarSchema = Type.Object(
  {
    payrollCalendarID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero unique identifier for the payroll calendar',
      }),
    ),
    name: Type.String({ description: 'Name of the calendar' }),
    calendarType: Type.Union(
      [
        Type.Literal('Weekly'),
        Type.Literal('Fortnightly'),
        Type.Literal('FourWeekly'),
        Type.Literal('Monthly'),
        Type.Literal('Annual'),
        Type.Literal('Quarterly'),
      ],
      { description: 'Type of the calendar' },
    ),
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
  },
  { ref: 'BankAccount' },
)

export type BankAccount = Static<typeof BankAccountSchema>

export const PaymentMethodSchema = Type.Object(
  {
    paymentMethod: Type.Union(
      [Type.Literal('Cheque'), Type.Literal('Electronically'), Type.Literal('Manual')],
      { description: 'The payment method code' },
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
    numberOfUnitsPerDay: Type.Optional(
      Type.Number({
        description: 'The Number of Units per day for the corresponding salary and wages',
      }),
    ),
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
  },
  { ref: 'EarningsLine' },
)

export type EarningsLine = Static<typeof EarningsLineSchema>

export const EarningsLinesSchema = Type.Array(EarningsLineSchema, { ref: 'EarningsLines' })

export type EarningsLines = Static<typeof EarningsLinesSchema>

export const LeaveEarningsLineSchema = Type.Object(
  {
    earningsRateID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for payroll leave earnings rate',
      }),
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
    earningsRateID: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Xero identifier for payroll timesheet earnings rate',
      }),
    ),
    ratePerUnit: Type.Optional(
      Type.Number({ description: 'Rate per unit for timesheet earnings line' }),
    ),
    numberOfUnits: Type.Optional(
      Type.Number({ description: 'Timesheet earnings number of units' }),
    ),
    fixedAmount: Type.Optional(
      Type.Number({
        description:
          'Timesheet earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
      }),
    ),
    amount: Type.Optional(
      Type.Number({ description: 'The amount of the timesheet earnings line.' }),
    ),
    isLinkedToTimesheet: Type.Optional(
      Type.Boolean({
        description:
          'Identifies if the timesheet earnings is taken from the timesheet. False for leave earnings line',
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

export const BenefitLineSchema = Type.Object(
  {
    benefitTypeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier for payroll benefit type' }),
    ),
    displayName: Type.Optional(Type.String({ description: 'Benefit display name' })),
    amount: Type.Optional(Type.Number({ description: 'The amount of the benefit line.' })),
    fixedAmount: Type.Optional(Type.Number({ description: 'Benefit fixed amount' })),
    percentage: Type.Optional(Type.Number({ description: 'Benefit rate percentage' })),
  },
  { ref: 'BenefitLine' },
)

export type BenefitLine = Static<typeof BenefitLineSchema>

export const BenefitLinesSchema = Type.Array(BenefitLineSchema, { ref: 'BenefitLines' })

export type BenefitLines = Static<typeof BenefitLinesSchema>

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
    isEmployerTax: Type.Optional(
      Type.Boolean({
        description:
          'Identifies if the amount is paid for by the employee or employer. True if employer pays the tax',
      }),
    ),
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

export const CourtOrderLineSchema = Type.Object(
  {
    courtOrderTypeID: Type.Optional(
      Type.String({ format: 'uuid', description: 'Xero identifier for payroll court order type' }),
    ),
    amount: Type.Optional(Type.Number({ description: 'Amount' })),
  },
  { ref: 'CourtOrderLine' },
)

export type CourtOrderLine = Static<typeof CourtOrderLineSchema>

export const CourtOrderLinesSchema = Type.Array(CourtOrderLineSchema, { ref: 'CourtOrderLines' })

export type CourtOrderLines = Static<typeof CourtOrderLinesSchema>

export const PayslipSchema = Type.Object(
  {
    paySlipID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for a Payslip' }),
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
        description: 'Total earnings before any deductions. Same as gross earnings for UK.',
      }),
    ),
    grossEarnings: Type.Optional(
      Type.Number({
        description: 'Total earnings before any deductions. Same as total earnings for UK.',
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
    totalCourtOrders: Type.Optional(
      Type.Number({
        description: "Total amounts required by law to subtract from the employee's earnings",
      }),
    ),
    totalBenefits: Type.Optional(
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
    benefitLines: Type.Optional(BenefitLinesSchema),
    paymentLines: Type.Optional(PaymentLinesSchema),
    employeeTaxLines: Type.Optional(TaxLinesSchema),
    employerTaxLines: Type.Optional(TaxLinesSchema),
    courtOrderLines: Type.Optional(CourtOrderLinesSchema),
  },
  { ref: 'Payslip' },
)

export type Payslip = Static<typeof PayslipSchema>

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
    calendarType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Weekly'),
          Type.Literal('Fortnightly'),
          Type.Literal('FourWeekly'),
          Type.Literal('Monthly'),
          Type.Literal('Annual'),
          Type.Literal('Quarterly'),
        ],
        { description: 'Calendar type of the pay run' },
      ),
    ),
    postedDateTime: Type.Optional(
      Type.String({ format: 'date', description: 'Posted date time of the pay run' }),
    ),
    paySlips: Type.Optional(Type.Array(PayslipSchema)),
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

export const PayslipObjectSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    paySlip: Type.Optional(PayslipSchema),
  },
  { ref: 'PayslipObject' },
)

export type PayslipObject = Static<typeof PayslipObjectSchema>

export const PayslipsSchema = Type.Object(
  {
    pagination: Type.Optional(PaginationSchema),
    problem: Type.Optional(ProblemSchema),
    paySlips: Type.Optional(Type.Array(PayslipSchema)),
  },
  { ref: 'Payslips' },
)

export type Payslips = Static<typeof PayslipsSchema>

export const AccountSchema = Type.Object(
  {
    accountID: Type.Optional(
      Type.String({ format: 'uuid', description: 'The Xero identifier for Settings.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BANK'),
          Type.Literal('EMPLOYERSNIC'),
          Type.Literal('NICLIABILITY'),
          Type.Literal('PAYEECONTRIBUTION'),
          Type.Literal('PAYELIABILITY'),
          Type.Literal('WAGESPAYABLE'),
          Type.Literal('WAGESEXPENSE'),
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
