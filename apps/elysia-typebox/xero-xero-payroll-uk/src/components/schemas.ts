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
    example: '123 Main St',
    description: 'Address line 1 for employee home address',
  }),
  addressLine2: t.Optional(
    t.String({ example: 'Apt 4', description: 'Address line 2 for employee home address' }),
  ),
  city: t.String({ example: 'Fulham', description: 'Suburb for employee home address' }),
  postCode: t.String({ example: 'SW6 6EY', description: 'PostCode for employee home address' }),
  countryName: t.Optional(
    t.String({ example: 'United Kingdom', description: 'Country of HomeAddress' }),
  ),
})

export const NICategoryLetterSchema = t.UnionEnum(
  ['A', 'B', 'C', 'F', 'H', 'I', 'J', 'L', 'M', 'S', 'V', 'X', 'Z', 'D', 'E', 'K', 'N'],
  { example: 'I', description: "The employee's NI Category letter.", default: undefined },
)

export const NICategorySchema = t.Union([
  t.Object({
    niCategory: t.Optional(
      t.UnionEnum(['F', 'I', 'L', 'S', 'N', 'E', 'D', 'K'], { default: undefined }),
    ),
  }),
  t.Object({ niCategory: t.Optional(t.Literal('V')) }),
])

export const EmploymentStatusSchema = t.UnionEnum(
  ['Employee', 'Worker', 'Unspecified', 'OffPayrollWorker'],
  {
    example: 'Employee',
    description: 'The employment status of the employee.',
    default: undefined,
  },
)

export const ContractTypeSchema = t.UnionEnum(['FullTime', 'PartTime', 'ZeroHour', 'Unspecified'], {
  example: 'FullTime',
  description: 'The contract type of the employee.',
  default: undefined,
})

export const DevelopmentalRoleDetailsSchema = t.Object({
  startDate: t.Date({
    example: '2024-12-02',
    description: 'The start date of the developmental role',
  }),
  endDate: t.Date({ example: '2024-12-02', description: 'The end date of the developmental role' }),
  developmentalRole: t.String({
    example: 'Apprentice',
    description: 'The developmental role type - "Apprentice" is the only supported role currently',
  }),
  publicKey: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The public key of the developmental role. Public key is required if the intention is to edit an existing developmental role. If no key is supplied a new developmental role will be created',
    }),
  ),
})

export const ContractsSchema = t.Object({
  startDate: t.Date({
    example: '2024-12-02',
    description:
      'The contract start date of the employee. This will be locked once an employee has been paid and cannot be changed (YYYY-MM-DD)',
  }),
  employmentStatus: EmploymentStatusSchema,
  contractType: ContractTypeSchema,
  publicKey: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The public key of the contract. Public key is required if the intention is to edit an existing contract. If no key is supplied a new contract will be created',
    }),
  ),
  isFixedTerm: t.Optional(
    t.Boolean({
      description:
        'describes whether the contract is fixed term (required if trying to create Fixed term contract)',
    }),
  ),
  fixedTermEndDate: t.Optional(
    t.Date({
      example: '2025-11-01',
      description:
        'The fixed term end date of the employee. Not required if isFixedTerm is false or not provided (required if trying to create Fixed term contract)',
    }),
  ),
  developmentalRoleDetails: t.Optional(DevelopmentalRoleDetailsSchema),
})

export const EmployeeSchema = t.Object({
  employeeID: t.Optional(
    t.String({
      format: 'uuid',
      example: 'd90457c4-f1be-4f2e-b4e3-f766390a7e30',
      description: 'Xero unique identifier for the employee',
    }),
  ),
  title: t.String({ example: 'Mrs', description: 'Title of the employee' }),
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
  gender: t.UnionEnum(['M', 'F'], {
    example: 'F',
    description: 'The employee’s gender',
    default: undefined,
  }),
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
  niCategory: t.Optional(NICategoryLetterSchema),
  niCategories: t.Optional(
    t.Array(NICategorySchema, { description: "The employee's NI categories" }),
  ),
  nationalInsuranceNumber: t.Optional(
    t.String({ example: 'AB123456C', description: 'National insurance number of the employee' }),
  ),
  isOffPayrollWorker: t.Optional(
    t.Boolean({ description: 'Whether the employee is an off payroll worker' }),
  ),
  contracts: t.Optional(t.Array(ContractsSchema, { description: "The employee's contracts" })),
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
  startDate: t.Date({ description: 'Start date of the employment (YYYY-MM-DD)' }),
  employeeNumber: t.String({ example: 7, description: 'The employment number of the employee' }),
  niCategory: t.Optional(NICategoryLetterSchema),
  niCategories: t.Array(NICategorySchema, { description: "The employee's NI categories" }),
  contracts: t.Optional(t.Array(ContractsSchema, { description: "The employee's contracts" })),
})

export const EmploymentObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  employment: t.Optional(EmploymentSchema),
})

export const EmployeeTaxSchema = t.Object({
  starterType: t.Optional(
    t.String({ example: 'New Employee with P45', description: 'The Starter type.' }),
  ),
  starterDeclaration: t.Optional(
    t.String({
      example: 'B.) This is currently their only job',
      description: 'Starter declaration.',
    }),
  ),
  taxCode: t.Optional(t.String({ example: '1185L', description: 'The Tax code.' })),
  w1M1: t.Optional(t.Boolean({ description: 'Describes whether the tax settings is W1M1' })),
  previousTaxablePay: t.Optional(
    t.Number({ format: 'double', description: 'The previous taxable pay' }),
  ),
  previousTaxPaid: t.Optional(
    t.Number({ format: 'double', description: 'The tax amount previously paid' }),
  ),
  studentLoanDeduction: t.Optional(
    t.String({ example: 'Plan Type 2', description: "The employee's student loan deduction type" }),
  ),
  hasPostGraduateLoans: t.Optional(
    t.Boolean({ description: 'Describes whether the employee has post graduate loans' }),
  ),
  isDirector: t.Optional(t.Boolean({ description: 'Describes whether the employee is director' })),
  directorshipStartDate: t.Optional(t.Date({ description: 'The directorship start date' })),
  nicCalculationMethod: t.Optional(
    t.String({ example: 'Annualized', description: 'NICs calculation method' }),
  ),
})

export const EmployeeTaxObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  employeeTax: t.Optional(EmployeeTaxSchema),
})

export const EmployeeOpeningBalancesSchema = t.Object({
  statutoryAdoptionPay: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
    }),
  ),
  statutoryMaternityPay: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
    }),
  ),
  statutoryPaternityPay: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
    }),
  ),
  statutorySharedParentalPay: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
    }),
  ),
  statutorySickPay: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
    }),
  ),
  priorEmployeeNumber: t.Optional(
    t.Number({
      format: 'double',
      description: "The unique employee number issued by the employee's former employer",
    }),
  ),
})

export const EmployeeOpeningBalancesObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  openingBalances: t.Optional(EmployeeOpeningBalancesSchema),
})

export const LeavePeriodSchema = t.Object({
  periodStartDate: t.Optional(t.Date({ description: 'The Pay Period Start Date (YYYY-MM-DD)' })),
  periodEndDate: t.Optional(t.Date({ description: 'The Pay Period End Date (YYYY-MM-DD)' })),
  numberOfUnits: t.Optional(
    t.Number({ format: 'double', description: 'The Number of Units for the leave' }),
  ),
  periodStatus: t.Optional(
    t.UnionEnum(['Approved', 'Completed'], { description: 'Period Status', default: undefined }),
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
    t.UnionEnum(
      [
        'Sick',
        'Adoption',
        'Maternity',
        'Paternity',
        'Sharedparental',
        'Bereavement',
        'NeonatalCare',
      ],
      { description: 'The type of statutory leave', default: undefined },
    ),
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
    t.UnionEnum(
      [
        'Sick',
        'Adoption',
        'Maternity',
        'Paternity',
        'Sharedparental',
        'Bereavement',
        'NeonatalCare',
        'BereavementNire',
      ],
      { description: 'The category of statutory leave', default: undefined },
    ),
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
  leaveTypeID: t.String({ format: 'uuid', description: 'The Xero identifier for leave type' }),
  scheduleOfAccrual: t.UnionEnum(
    ['BeginningOfCalendarYear', 'OnAnniversaryDate', 'EachPayPeriod', 'OnHourWorked'],
    { description: 'The schedule of accrual', default: undefined },
  ),
  hoursAccruedAnnually: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The number of hours accrued for the leave annually. This is 0 when the scheduleOfAccrual chosen is "OnHourWorked"',
    }),
  ),
  maximumToAccrue: t.Optional(
    t.Number({
      format: 'double',
      description: 'The maximum number of hours that can be accrued for the leave',
    }),
  ),
  openingBalance: t.Optional(
    t.Number({
      format: 'double',
      description: 'The initial number of hours assigned when the leave was added to the employee',
    }),
  ),
  rateAccruedHourly: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The number of hours added to the leave balance for every hour worked by the employee. This is normally 0, unless the scheduleOfAccrual chosen is "OnHourWorked"',
    }),
  ),
  scheduleOfAccrualDate: t.Optional(
    t.Date({
      example: '2024-04-01',
      description:
        'The date when an employee becomes entitled to their accrual. Only applicable when scheduleOfAccrual is "OnAnniversaryDate"',
    }),
  ),
})

export const EmployeeLeaveTypesSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  leaveTypes: t.Optional(t.Array(EmployeeLeaveTypeSchema)),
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
  earningTemplates: t.Optional(EarningsTemplatesSchema),
})

export const EarningsTemplateObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  earningTemplate: t.Optional(EarningsTemplateSchema),
})

export const BenefitSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', description: 'unique identifier in Xero' })),
  name: t.String({ description: 'Name of the employer pension' }),
  category: t.UnionEnum(['StakeholderPension', 'Other'], {
    description: 'Category type of the employer pension',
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
  standardAmount: t.Optional(
    t.Number({ format: 'double', description: 'Standard amount of the employer pension' }),
  ),
  percentage: t.Number({
    format: 'double',
    description: 'Percentage of gross of the employer pension',
  }),
  calculationType: t.UnionEnum(['FixedAmount', 'PercentageOfGross'], {
    description: 'Calculation Type of the employer pension (FixedAmount or PercentageOfGross).',
    default: undefined,
  }),
  currentRecord: t.Optional(t.Boolean({ description: 'Identifier of a record is active or not.' })),
  subjectToNIC: t.Optional(t.Boolean({ description: 'Identifier of subject To NIC' })),
  subjectToPension: t.Optional(t.Boolean({ description: 'Identifier of subject To pension' })),
  subjectToTax: t.Optional(t.Boolean({ description: 'Identifier of subject To Tax' })),
  isCalculatingOnQualifyingEarnings: t.Optional(
    t.Boolean({ description: 'Identifier of calculating on qualifying earnings' }),
  ),
  showBalanceToEmployee: t.Optional(t.Boolean({ description: 'display the balance to employee' })),
})

export const BenefitsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  benefits: t.Optional(t.Array(BenefitSchema)),
})

export const BenefitObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  benefit: t.Optional(BenefitSchema),
})

export const DeductionSchema = t.Object({
  deductionId: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for Deduction' }),
  ),
  deductionName: t.String({ description: 'Name of the deduction' }),
  deductionCategory: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Deduction Category type', default: undefined },
    ),
  ),
  liabilityAccountId: t.String({
    format: 'uuid',
    description: 'Xero identifier for Liability Account',
  }),
  currentRecord: t.Optional(t.Boolean({ description: 'Identifier of a record is active or not.' })),
  standardAmount: t.Optional(
    t.Number({ format: 'double', description: 'Standard amount of the deduction' }),
  ),
  reducesSuperLiability: t.Optional(
    t.Boolean({ description: 'Identifier of reduces super liability' }),
  ),
  reducesTaxLiability: t.Optional(
    t.Boolean({ description: 'Identifier of reduces tax liability' }),
  ),
  calculationType: t.Optional(
    t.UnionEnum(['FixedAmount', 'PercentageOfGross'], {
      description: 'determine the calculation type whether fixed amount or percentage of gross',
      default: undefined,
    }),
  ),
  percentage: t.Optional(t.Number({ format: 'double', description: 'Percentage of gross' })),
  subjectToNIC: t.Optional(t.Boolean({ description: 'Identifier of subject To NIC' })),
  subjectToTax: t.Optional(t.Boolean({ description: 'Identifier of subject To Tax' })),
  isReducedByBasicRate: t.Optional(
    t.Boolean({ description: 'Identifier of reduced by basic rate applicable or not' }),
  ),
  applyToPensionCalculations: t.Optional(
    t.Boolean({ description: 'Identifier for apply to pension calculations' }),
  ),
  isCalculatingOnQualifyingEarnings: t.Optional(
    t.Boolean({ description: 'Identifier of calculating on qualifying earnings' }),
  ),
  isPension: t.Optional(t.Boolean({ description: 'Identifier of applicable for pension or not' })),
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

export const StatutoryDeductionsSchema = t.Array(StatutoryDeductionSchema)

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
  leaveID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero unique identifier for the leave' }),
  ),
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
  isStatutoryLeave: t.Optional(
    t.Boolean({ description: 'Shows whether the leave type is a statutory leave type or not' }),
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

export const PayRunCalendarSchema = t.Object({
  payrollCalendarID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero unique identifier for the payroll calendar' }),
  ),
  name: t.String({ description: 'Name of the calendar' }),
  calendarType: t.UnionEnum(
    ['Weekly', 'Fortnightly', 'FourWeekly', 'Monthly', 'Annual', 'Quarterly'],
    { description: 'Type of the calendar', default: undefined },
  ),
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
})

export const PaymentMethodSchema = t.Object({
  paymentMethod: t.UnionEnum(['Cheque', 'Electronically', 'Manual'], {
    description: 'The payment method code',
    default: undefined,
  }),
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
  numberOfUnitsPerDay: t.Optional(
    t.Number({
      format: 'double',
      description: 'The Number of Units per day for the corresponding salary and wages',
    }),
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
})

export const EarningsLinesSchema = t.Array(EarningsLineSchema)

export const LeaveEarningsLineSchema = t.Object({
  earningsRateID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll leave earnings rate' }),
  ),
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
})

export const LeaveEarningsLinesSchema = t.Array(LeaveEarningsLineSchema)

export const TimesheetEarningsLineSchema = t.Object({
  earningsRateID: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Xero identifier for payroll timesheet earnings rate',
    }),
  ),
  ratePerUnit: t.Optional(
    t.Number({ format: 'double', description: 'Rate per unit for timesheet earnings line' }),
  ),
  numberOfUnits: t.Optional(
    t.Number({ format: 'double', description: 'Timesheet earnings number of units' }),
  ),
  fixedAmount: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Timesheet earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
    }),
  ),
  amount: t.Optional(
    t.Number({ format: 'double', description: 'The amount of the timesheet earnings line.' }),
  ),
  isLinkedToTimesheet: t.Optional(
    t.Boolean({
      description:
        'Identifies if the timesheet earnings is taken from the timesheet. False for leave earnings line',
    }),
  ),
})

export const TimesheetEarningsLinesSchema = t.Array(TimesheetEarningsLineSchema)

export const DeductionLineSchema = t.Object({
  deductionTypeID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll deduction' }),
  ),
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

export const BenefitLineSchema = t.Object({
  benefitTypeID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll benefit type' }),
  ),
  displayName: t.Optional(t.String({ description: 'Benefit display name' })),
  amount: t.Optional(
    t.Number({ format: 'double', description: 'The amount of the benefit line.' }),
  ),
  fixedAmount: t.Optional(t.Number({ format: 'double', description: 'Benefit fixed amount' })),
  percentage: t.Optional(t.Number({ format: 'double', description: 'Benefit rate percentage' })),
})

export const BenefitLinesSchema = t.Array(BenefitLineSchema)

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
  isEmployerTax: t.Optional(
    t.Boolean({
      description:
        'Identifies if the amount is paid for by the employee or employer. True if employer pays the tax',
    }),
  ),
  amount: t.Optional(t.Number({ format: 'double', description: 'The amount of the tax line' })),
  globalTaxTypeID: t.Optional(t.String({ description: 'Tax type ID' })),
  manualAdjustment: t.Optional(
    t.Boolean({ description: 'Identifies if the tax line is a manual adjustment' }),
  ),
})

export const TaxLinesSchema = t.Array(TaxLineSchema)

export const CourtOrderLineSchema = t.Object({
  courtOrderTypeID: t.Optional(
    t.String({ format: 'uuid', description: 'Xero identifier for payroll court order type' }),
  ),
  amount: t.Optional(t.Number({ format: 'double', description: 'Amount' })),
})

export const CourtOrderLinesSchema = t.Array(CourtOrderLineSchema)

export const PayslipSchema = t.Object({
  paySlipID: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for a Payslip' }),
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
      description: 'Total earnings before any deductions. Same as gross earnings for UK.',
    }),
  ),
  grossEarnings: t.Optional(
    t.Number({
      format: 'double',
      description: 'Total earnings before any deductions. Same as total earnings for UK.',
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
  totalCourtOrders: t.Optional(
    t.Number({
      format: 'double',
      description: "Total amounts required by law to subtract from the employee's earnings",
    }),
  ),
  totalBenefits: t.Optional(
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
  benefitLines: t.Optional(BenefitLinesSchema),
  paymentLines: t.Optional(PaymentLinesSchema),
  employeeTaxLines: t.Optional(TaxLinesSchema),
  employerTaxLines: t.Optional(TaxLinesSchema),
  courtOrderLines: t.Optional(CourtOrderLinesSchema),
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
  calendarType: t.Optional(
    t.UnionEnum(['Weekly', 'Fortnightly', 'FourWeekly', 'Monthly', 'Annual', 'Quarterly'], {
      description: 'Calendar type of the pay run',
      default: undefined,
    }),
  ),
  postedDateTime: t.Optional(t.Date({ description: 'Posted date time of the pay run' })),
  paySlips: t.Optional(t.Array(PayslipSchema)),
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

export const PayslipObjectSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  paySlip: t.Optional(PayslipSchema),
})

export const PayslipsSchema = t.Object({
  pagination: t.Optional(PaginationSchema),
  problem: t.Optional(ProblemSchema),
  paySlips: t.Optional(t.Array(PayslipSchema)),
})

export const AccountSchema = t.Object({
  accountID: t.Optional(
    t.String({ format: 'uuid', description: 'The Xero identifier for Settings.' }),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
        'BANK',
        'EMPLOYERSNIC',
        'NICLIABILITY',
        'PAYEECONTRIBUTION',
        'PAYELIABILITY',
        'WAGESPAYABLE',
        'WAGESEXPENSE',
      ],
      { description: 'The assigned AccountType', default: undefined },
    ),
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
