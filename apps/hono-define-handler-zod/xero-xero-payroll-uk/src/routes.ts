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

export const AddressSchema = z.object({
  addressLine1: z
    .string()
    .meta({ description: 'Address line 1 for employee home address', examples: ['123 Main St'] }),
  addressLine2: z
    .string()
    .meta({ description: 'Address line 2 for employee home address', examples: ['Apt 4'] })
    .exactOptional(),
  city: z.string().meta({ description: 'Suburb for employee home address', examples: ['Fulham'] }),
  postCode: z
    .string()
    .meta({ description: 'PostCode for employee home address', examples: ['SW6 6EY'] }),
  countryName: z
    .string()
    .meta({ description: 'Country of HomeAddress', examples: ['United Kingdom'] })
    .exactOptional(),
})

export type Address = z.infer<typeof AddressSchema>

export const NICategoryLetterSchema = z
  .enum(['A', 'B', 'C', 'F', 'H', 'I', 'J', 'L', 'M', 'S', 'V', 'X', 'Z', 'D', 'E', 'K', 'N'])
  .meta({ description: "The employee's NI Category letter.", examples: ['I'] })

export type NICategoryLetter = z.infer<typeof NICategoryLetterSchema>

export const NICategorySchema = z.xor([
  z
    .looseObject({ niCategory: z.enum(['F', 'I', 'L', 'S', 'N', 'E', 'D', 'K']).exactOptional() })
    .refine((val) => ['workplacePostcode'].every((key) => key in val)),
  z
    .looseObject({ niCategory: z.literal('V').exactOptional() })
    .refine((val) => ['dateFirstEmployedAsCivilian'].every((key) => key in val)),
])

export type NICategory = z.infer<typeof NICategorySchema>

export const EmploymentStatusSchema = z
  .enum(['Employee', 'Worker', 'Unspecified', 'OffPayrollWorker'])
  .meta({ description: 'The employment status of the employee.', examples: ['Employee'] })

export type EmploymentStatus = z.infer<typeof EmploymentStatusSchema>

export const ContractTypeSchema = z
  .enum(['FullTime', 'PartTime', 'ZeroHour', 'Unspecified'])
  .meta({ description: 'The contract type of the employee.', examples: ['FullTime'] })

export type ContractType = z.infer<typeof ContractTypeSchema>

export const DevelopmentalRoleDetailsSchema = z.object({
  startDate: z.iso
    .date()
    .meta({ description: 'The start date of the developmental role', examples: ['2024-12-02'] }),
  endDate: z.iso
    .date()
    .meta({ description: 'The end date of the developmental role', examples: ['2024-12-02'] }),
  developmentalRole: z
    .string()
    .meta({
      description:
        'The developmental role type - "Apprentice" is the only supported role currently',
      examples: ['Apprentice'],
    }),
  publicKey: z
    .uuid()
    .meta({
      description:
        'The public key of the developmental role. Public key is required if the intention is to edit an existing developmental role. If no key is supplied a new developmental role will be created',
    })
    .exactOptional(),
})

export type DevelopmentalRoleDetails = z.infer<typeof DevelopmentalRoleDetailsSchema>

export const ContractsSchema = z.object({
  startDate: z.iso
    .date()
    .meta({
      description:
        'The contract start date of the employee. This will be locked once an employee has been paid and cannot be changed (YYYY-MM-DD)',
      examples: ['2024-12-02'],
    }),
  employmentStatus: EmploymentStatusSchema,
  contractType: ContractTypeSchema,
  publicKey: z
    .uuid()
    .meta({
      description:
        'The public key of the contract. Public key is required if the intention is to edit an existing contract. If no key is supplied a new contract will be created',
    })
    .exactOptional(),
  isFixedTerm: z
    .boolean()
    .meta({
      description:
        'describes whether the contract is fixed term (required if trying to create Fixed term contract)',
    })
    .exactOptional(),
  fixedTermEndDate: z.iso
    .date()
    .meta({
      description:
        'The fixed term end date of the employee. Not required if isFixedTerm is false or not provided (required if trying to create Fixed term contract)',
      examples: ['2025-11-01'],
    })
    .exactOptional(),
  developmentalRoleDetails: DevelopmentalRoleDetailsSchema.exactOptional(),
})

export type Contracts = z.infer<typeof ContractsSchema>

export const EmployeeSchema = z.object({
  employeeID: z
    .uuid()
    .meta({
      description: 'Xero unique identifier for the employee',
      examples: ['d90457c4-f1be-4f2e-b4e3-f766390a7e30'],
    })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of the employee', examples: ['Mrs'] }),
  firstName: z.string().meta({ description: 'First name of employee', examples: ['Karen'] }),
  lastName: z.string().meta({ description: 'Last name of employee', examples: ['Jones'] }),
  dateOfBirth: z.iso
    .date()
    .meta({ description: 'Date of birth of the employee (YYYY-MM-DD)', examples: ['2019-01-02'] }),
  address: AddressSchema,
  email: z
    .string()
    .meta({ description: 'The email address for the employee', examples: ['developer@me.com'] })
    .exactOptional(),
  gender: z.enum(['M', 'F']).meta({ description: 'The employee’s gender', examples: ['F'] }),
  phoneNumber: z
    .string()
    .meta({ description: 'Employee phone number', examples: ['415-555-1212'] })
    .exactOptional(),
  startDate: z.iso
    .date()
    .meta({
      description: 'Employment start date of the employee at the time it was requested',
      examples: ['2020-01-19'],
    })
    .exactOptional(),
  endDate: z.iso
    .date()
    .meta({
      description: 'Employment end date of the employee at the time it was requested',
      examples: ['2020-01-19'],
    })
    .exactOptional(),
  payrollCalendarID: z
    .uuid()
    .meta({ description: 'Xero unique identifier for the payroll calendar of the employee' })
    .exactOptional(),
  updatedDateUTC: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC timestamp of last update to the employee' })
    .exactOptional(),
  createdDateUTC: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC timestamp when the employee was created in Xero' })
    .exactOptional(),
  niCategory: NICategoryLetterSchema.meta({ deprecated: true }).exactOptional(),
  niCategories: z
    .array(NICategorySchema)
    .meta({ description: "The employee's NI categories" })
    .exactOptional(),
  nationalInsuranceNumber: z
    .string()
    .meta({ description: 'National insurance number of the employee', examples: ['AB123456C'] })
    .exactOptional(),
  isOffPayrollWorker: z
    .boolean()
    .meta({ description: 'Whether the employee is an off payroll worker' })
    .exactOptional(),
  contracts: z
    .array(ContractsSchema)
    .meta({ description: "The employee's contracts" })
    .exactOptional(),
})

export type Employee = z.infer<typeof EmployeeSchema>

export const EmployeesSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  employees: z.array(EmployeeSchema).exactOptional(),
})

export type Employees = z.infer<typeof EmployeesSchema>

export const EmployeeObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  employee: EmployeeSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
})

export type EmployeeObject = z.infer<typeof EmployeeObjectSchema>

export const EmploymentSchema = z.object({
  payrollCalendarID: z
    .uuid()
    .meta({ description: 'Xero unique identifier for the payroll calendar of the employee' }),
  startDate: z.iso.date().meta({ description: 'Start date of the employment (YYYY-MM-DD)' }),
  employeeNumber: z
    .string()
    .meta({ description: 'The employment number of the employee', examples: [7] }),
  niCategory: NICategoryLetterSchema.meta({ deprecated: true }).exactOptional(),
  niCategories: z.array(NICategorySchema).meta({ description: "The employee's NI categories" }),
  contracts: z
    .array(ContractsSchema)
    .meta({ description: "The employee's contracts" })
    .exactOptional(),
})

export type Employment = z.infer<typeof EmploymentSchema>

export const EmploymentObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  employment: EmploymentSchema.exactOptional(),
})

export type EmploymentObject = z.infer<typeof EmploymentObjectSchema>

export const EmployeeTaxSchema = z.object({
  starterType: z
    .string()
    .meta({ description: 'The Starter type.', examples: ['New Employee with P45'] })
    .exactOptional(),
  starterDeclaration: z
    .string()
    .meta({
      description: 'Starter declaration.',
      examples: ['B.) This is currently their only job'],
    })
    .exactOptional(),
  taxCode: z
    .string()
    .meta({ description: 'The Tax code.', examples: ['1185L'] })
    .exactOptional(),
  w1M1: z
    .boolean()
    .meta({ description: 'Describes whether the tax settings is W1M1' })
    .exactOptional(),
  previousTaxablePay: z.number().meta({ description: 'The previous taxable pay' }).exactOptional(),
  previousTaxPaid: z
    .number()
    .meta({ description: 'The tax amount previously paid' })
    .exactOptional(),
  studentLoanDeduction: z
    .string()
    .meta({ description: "The employee's student loan deduction type", examples: ['Plan Type 2'] })
    .exactOptional(),
  hasPostGraduateLoans: z
    .boolean()
    .meta({ description: 'Describes whether the employee has post graduate loans' })
    .exactOptional(),
  isDirector: z
    .boolean()
    .meta({ description: 'Describes whether the employee is director' })
    .exactOptional(),
  directorshipStartDate: z.iso
    .date()
    .meta({ description: 'The directorship start date' })
    .exactOptional(),
  nicCalculationMethod: z
    .string()
    .meta({ description: 'NICs calculation method', examples: ['Annualized'] })
    .exactOptional(),
})

export type EmployeeTax = z.infer<typeof EmployeeTaxSchema>

export const EmployeeTaxObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  employeeTax: EmployeeTaxSchema.exactOptional(),
})

export type EmployeeTaxObject = z.infer<typeof EmployeeTaxObjectSchema>

export const EmployeeOpeningBalancesSchema = z.object({
  statutoryAdoptionPay: z
    .number()
    .meta({
      description:
        'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
    })
    .exactOptional(),
  statutoryMaternityPay: z
    .number()
    .meta({
      description:
        'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
    })
    .exactOptional(),
  statutoryPaternityPay: z
    .number()
    .meta({
      description:
        'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
    })
    .exactOptional(),
  statutorySharedParentalPay: z
    .number()
    .meta({
      description:
        'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
    })
    .exactOptional(),
  statutorySickPay: z
    .number()
    .meta({
      description:
        'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
    })
    .exactOptional(),
  priorEmployeeNumber: z
    .number()
    .meta({ description: "The unique employee number issued by the employee's former employer" })
    .exactOptional(),
})

export type EmployeeOpeningBalances = z.infer<typeof EmployeeOpeningBalancesSchema>

export const EmployeeOpeningBalancesObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  openingBalances: EmployeeOpeningBalancesSchema.exactOptional(),
})

export type EmployeeOpeningBalancesObject = z.infer<typeof EmployeeOpeningBalancesObjectSchema>

export const LeavePeriodSchema = z.object({
  periodStartDate: z.iso
    .date()
    .meta({ description: 'The Pay Period Start Date (YYYY-MM-DD)' })
    .exactOptional(),
  periodEndDate: z.iso
    .date()
    .meta({ description: 'The Pay Period End Date (YYYY-MM-DD)' })
    .exactOptional(),
  numberOfUnits: z
    .number()
    .meta({ description: 'The Number of Units for the leave' })
    .exactOptional(),
  periodStatus: z
    .enum(['Approved', 'Completed'])
    .meta({ description: 'Period Status' })
    .exactOptional(),
})

export type LeavePeriod = z.infer<typeof LeavePeriodSchema>

export const EmployeeLeaveSchema = z.object({
  leaveID: z.uuid().meta({ description: 'The Xero identifier for LeaveType' }).exactOptional(),
  leaveTypeID: z.uuid().meta({ description: 'The Xero identifier for LeaveType' }),
  description: z.string().meta({ description: 'The description of the leave  (max length = 50)' }),
  startDate: z.iso.date().meta({ description: 'Start date of the leave (YYYY-MM-DD)' }),
  endDate: z.iso.date().meta({ description: 'End date of the leave (YYYY-MM-DD)' }),
  periods: z
    .array(LeavePeriodSchema)
    .meta({
      description:
        'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
    })
    .exactOptional(),
  updatedDateUTC: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC timestamp of last update to the leave type note' })
    .exactOptional(),
})

export type EmployeeLeave = z.infer<typeof EmployeeLeaveSchema>

export const EmployeeLeavesSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  leave: z.array(EmployeeLeaveSchema).exactOptional(),
})

export type EmployeeLeaves = z.infer<typeof EmployeeLeavesSchema>

export const EmployeeLeaveObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  leave: EmployeeLeaveSchema.exactOptional(),
})

export type EmployeeLeaveObject = z.infer<typeof EmployeeLeaveObjectSchema>

export const LeavePeriodsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  periods: z.array(LeavePeriodSchema).exactOptional(),
})

export type LeavePeriods = z.infer<typeof LeavePeriodsSchema>

export const EmployeeLeaveBalanceSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of the leave type.', examples: ['Holiday'] })
    .exactOptional(),
  leaveTypeID: z.uuid().meta({ description: 'The Xero identifier for leave type' }).exactOptional(),
  balance: z
    .number()
    .meta({ description: 'The employees current balance for the corresponding leave type.' })
    .exactOptional(),
  typeOfUnits: z
    .string()
    .meta({ description: 'The type of the units of the leave.', examples: ['hours'] })
    .exactOptional(),
})

export type EmployeeLeaveBalance = z.infer<typeof EmployeeLeaveBalanceSchema>

export const EmployeeLeaveBalancesSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  leaveBalances: z.array(EmployeeLeaveBalanceSchema).exactOptional(),
})

export type EmployeeLeaveBalances = z.infer<typeof EmployeeLeaveBalancesSchema>

export const EmployeeStatutoryLeaveBalanceSchema = z.object({
  leaveType: z
    .enum([
      'Sick',
      'Adoption',
      'Maternity',
      'Paternity',
      'Sharedparental',
      'Bereavement',
      'NeonatalCare',
    ])
    .meta({ description: 'The type of statutory leave' })
    .exactOptional(),
  balanceRemaining: z
    .number()
    .meta({
      description: 'The balance remaining for the corresponding leave type as of specified date.',
    })
    .exactOptional(),
  units: z.literal('Hours').meta({ description: 'The units will be "Hours"' }).exactOptional(),
})

export type EmployeeStatutoryLeaveBalance = z.infer<typeof EmployeeStatutoryLeaveBalanceSchema>

export const EmployeeStatutoryLeaveBalanceObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  leaveBalance: EmployeeStatutoryLeaveBalanceSchema.exactOptional(),
})

export type EmployeeStatutoryLeaveBalanceObject = z.infer<
  typeof EmployeeStatutoryLeaveBalanceObjectSchema
>

export const EmployeeStatutoryLeaveSummarySchema = z.object({
  statutoryLeaveID: z
    .uuid()
    .meta({ description: 'The unique identifier (guid) of a statutory leave.' })
    .exactOptional(),
  employeeID: z
    .uuid()
    .meta({ description: 'The unique identifier (guid) of the employee' })
    .exactOptional(),
  type: z
    .enum([
      'Sick',
      'Adoption',
      'Maternity',
      'Paternity',
      'Sharedparental',
      'Bereavement',
      'NeonatalCare',
      'BereavementNire',
    ])
    .meta({ description: 'The category of statutory leave' })
    .exactOptional(),
  startDate: z.iso.date().meta({ description: 'The date when the leave starts' }).exactOptional(),
  endDate: z.iso.date().meta({ description: 'The date when the leave ends' }).exactOptional(),
  isEntitled: z
    .boolean()
    .meta({ description: 'Whether the leave was entitled to receive payment' })
    .exactOptional(),
  status: z
    .enum(['Pending', 'In-Progress', 'Completed'])
    .meta({ description: 'The status of the leave' })
    .exactOptional(),
})

export type EmployeeStatutoryLeaveSummary = z.infer<typeof EmployeeStatutoryLeaveSummarySchema>

export const EmployeeStatutoryLeavesSummariesSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  statutoryLeaves: z.array(EmployeeStatutoryLeaveSummarySchema).exactOptional(),
})

export type EmployeeStatutoryLeavesSummaries = z.infer<
  typeof EmployeeStatutoryLeavesSummariesSchema
>

export const EmployeeStatutorySickLeaveSchema = z.object({
  statutoryLeaveID: z
    .uuid()
    .meta({ description: 'The unique identifier (guid) of a statutory leave' })
    .exactOptional(),
  employeeID: z.uuid().meta({ description: 'The unique identifier (guid) of the employee' }),
  leaveTypeID: z
    .uuid()
    .meta({
      description:
        'The unique identifier (guid) of the "Statutory Sick Leave (non-pensionable)" pay item',
    }),
  startDate: z.iso.date().meta({ description: 'The date when the leave starts' }),
  endDate: z.iso.date().meta({ description: 'The date when the leave ends' }),
  type: z
    .string()
    .meta({ description: 'the type of statutory leave', examples: ['Sick'] })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'the type of statutory leave', examples: ['Pending'] })
    .exactOptional(),
  workPattern: z
    .array(z.string())
    .meta({
      description:
        'The days of the work week the employee is scheduled to work at the time the leave is taken',
    }),
  isPregnancyRelated: z
    .boolean()
    .meta({ description: 'Whether the sick leave was pregnancy related' }),
  sufficientNotice: z
    .boolean()
    .meta({
      description:
        'Whether the employee provided sufficient notice and documentation as required by the employer supporting the sick leave request',
    }),
  isEntitled: z
    .boolean()
    .meta({ description: 'Whether the leave was entitled to receive payment' })
    .exactOptional(),
  entitlementWeeksRequested: z
    .number()
    .meta({ description: 'The amount of requested time (in weeks)' })
    .exactOptional(),
  entitlementWeeksQualified: z
    .number()
    .meta({
      description:
        'The amount of statutory sick leave time off (in weeks) that is available to take at the time the leave was requested',
    })
    .exactOptional(),
  entitlementWeeksRemaining: z
    .number()
    .meta({
      description:
        'A calculated amount of time (in weeks) that remains for the statutory sick leave period',
    })
    .exactOptional(),
  overlapsWithOtherLeave: z
    .boolean()
    .meta({
      description:
        "Whether another leave (Paternity, Shared Parental specifically) occurs during the requested leave's period. While this is allowed it could affect payment amounts",
    })
    .exactOptional(),
  entitlementFailureReasons: z
    .array(
      z.enum([
        'UnableToCalculateAwe',
        'AweLowerThanLel',
        'NotQualifiedInPreviousPiw',
        'ExceededMaximumEntitlementWeeksOfSsp',
        'ExceededMaximumDurationOfPiw',
        'SufficientNoticeNotGiven',
      ]),
    )
    .meta({
      description:
        'If the leave requested was considered "not entitled", the reasons why are listed here.',
    })
    .exactOptional(),
})

export type EmployeeStatutorySickLeave = z.infer<typeof EmployeeStatutorySickLeaveSchema>

export const EmployeeStatutorySickLeavesSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  statutorySickLeave: z.array(EmployeeStatutorySickLeaveSchema).exactOptional(),
})

export type EmployeeStatutorySickLeaves = z.infer<typeof EmployeeStatutorySickLeavesSchema>

export const EmployeeStatutorySickLeaveObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  statutorySickLeave: EmployeeStatutorySickLeaveSchema.exactOptional(),
})

export type EmployeeStatutorySickLeaveObject = z.infer<
  typeof EmployeeStatutorySickLeaveObjectSchema
>

export const EmployeeLeaveTypeSchema = z.object({
  leaveTypeID: z.uuid().meta({ description: 'The Xero identifier for leave type' }),
  scheduleOfAccrual: z
    .enum(['BeginningOfCalendarYear', 'OnAnniversaryDate', 'EachPayPeriod', 'OnHourWorked'])
    .meta({ description: 'The schedule of accrual' }),
  hoursAccruedAnnually: z
    .number()
    .meta({
      description:
        'The number of hours accrued for the leave annually. This is 0 when the scheduleOfAccrual chosen is "OnHourWorked"',
    })
    .exactOptional(),
  maximumToAccrue: z
    .number()
    .meta({ description: 'The maximum number of hours that can be accrued for the leave' })
    .exactOptional(),
  openingBalance: z
    .number()
    .meta({
      description: 'The initial number of hours assigned when the leave was added to the employee',
    })
    .exactOptional(),
  rateAccruedHourly: z
    .number()
    .meta({
      description:
        'The number of hours added to the leave balance for every hour worked by the employee. This is normally 0, unless the scheduleOfAccrual chosen is "OnHourWorked"',
    })
    .exactOptional(),
  scheduleOfAccrualDate: z.iso
    .date()
    .meta({
      description:
        'The date when an employee becomes entitled to their accrual. Only applicable when scheduleOfAccrual is "OnAnniversaryDate"',
      examples: ['2024-04-01'],
    })
    .exactOptional(),
})

export type EmployeeLeaveType = z.infer<typeof EmployeeLeaveTypeSchema>

export const EmployeeLeaveTypesSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  leaveTypes: z.array(EmployeeLeaveTypeSchema).exactOptional(),
})

export type EmployeeLeaveTypes = z.infer<typeof EmployeeLeaveTypesSchema>

export const EmployeeLeaveTypeObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  leaveType: EmployeeLeaveTypeSchema.exactOptional(),
})

export type EmployeeLeaveTypeObject = z.infer<typeof EmployeeLeaveTypeObjectSchema>

export const EarningsTemplateSchema = z.object({
  payTemplateEarningID: z
    .uuid()
    .meta({ description: 'The Xero identifier for the earnings template' })
    .exactOptional(),
  ratePerUnit: z.number().meta({ description: 'The rate per unit' }).exactOptional(),
  numberOfUnits: z.number().meta({ description: 'The rate per unit' }).exactOptional(),
  fixedAmount: z.number().meta({ description: 'The fixed amount per period' }).exactOptional(),
  earningsRateID: z
    .uuid()
    .meta({ description: 'The corresponding earnings rate identifier' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The read-only name of the Earning Template.' })
    .exactOptional(),
})

export type EarningsTemplate = z.infer<typeof EarningsTemplateSchema>

export const EarningsTemplatesSchema = z.array(EarningsTemplateSchema)

export type EarningsTemplates = z.infer<typeof EarningsTemplatesSchema>

export const EmployeePayTemplateSchema = z.object({
  employeeID: z.uuid().meta({ description: 'Unique identifier for the employee' }).exactOptional(),
  earningTemplates: EarningsTemplatesSchema,
})

export type EmployeePayTemplate = z.infer<typeof EmployeePayTemplateSchema>

export const EmployeePayTemplateObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  payTemplate: EmployeePayTemplateSchema.exactOptional(),
})

export type EmployeePayTemplateObject = z.infer<typeof EmployeePayTemplateObjectSchema>

export const EmployeePayTemplatesSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  earningTemplates: EarningsTemplatesSchema.exactOptional(),
})

export type EmployeePayTemplates = z.infer<typeof EmployeePayTemplatesSchema>

export const EarningsTemplateObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  earningTemplate: EarningsTemplateSchema.exactOptional(),
})

export type EarningsTemplateObject = z.infer<typeof EarningsTemplateObjectSchema>

export const BenefitSchema = z.object({
  id: z.uuid().meta({ description: 'unique identifier in Xero' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the employer pension' }),
  category: z
    .enum(['StakeholderPension', 'Other'])
    .meta({ description: 'Category type of the employer pension' }),
  liabilityAccountId: z.uuid().meta({ description: 'Xero identifier for Liability Account' }),
  expenseAccountId: z.uuid().meta({ description: 'Xero identifier for Expense Account' }),
  standardAmount: z
    .number()
    .meta({ description: 'Standard amount of the employer pension' })
    .exactOptional(),
  percentage: z.number().meta({ description: 'Percentage of gross of the employer pension' }),
  calculationType: z
    .enum(['FixedAmount', 'PercentageOfGross'])
    .meta({
      description: 'Calculation Type of the employer pension (FixedAmount or PercentageOfGross).',
    }),
  currentRecord: z
    .boolean()
    .meta({ description: 'Identifier of a record is active or not.' })
    .exactOptional(),
  subjectToNIC: z.boolean().meta({ description: 'Identifier of subject To NIC' }).exactOptional(),
  subjectToPension: z
    .boolean()
    .meta({ description: 'Identifier of subject To pension' })
    .exactOptional(),
  subjectToTax: z.boolean().meta({ description: 'Identifier of subject To Tax' }).exactOptional(),
  isCalculatingOnQualifyingEarnings: z
    .boolean()
    .meta({ description: 'Identifier of calculating on qualifying earnings' })
    .exactOptional(),
  showBalanceToEmployee: z
    .boolean()
    .meta({ description: 'display the balance to employee' })
    .exactOptional(),
})

export type Benefit = z.infer<typeof BenefitSchema>

export const BenefitsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  benefits: z.array(BenefitSchema).exactOptional(),
})

export type Benefits = z.infer<typeof BenefitsSchema>

export const BenefitObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  benefit: BenefitSchema.exactOptional(),
})

export type BenefitObject = z.infer<typeof BenefitObjectSchema>

export const DeductionSchema = z.object({
  deductionId: z.uuid().meta({ description: 'The Xero identifier for Deduction' }).exactOptional(),
  deductionName: z.string().meta({ description: 'Name of the deduction' }),
  deductionCategory: z
    .enum([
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
    ])
    .meta({ description: 'Deduction Category type' })
    .exactOptional(),
  liabilityAccountId: z.uuid().meta({ description: 'Xero identifier for Liability Account' }),
  currentRecord: z
    .boolean()
    .meta({ description: 'Identifier of a record is active or not.' })
    .exactOptional(),
  standardAmount: z
    .number()
    .meta({ description: 'Standard amount of the deduction' })
    .exactOptional(),
  reducesSuperLiability: z
    .boolean()
    .meta({ description: 'Identifier of reduces super liability' })
    .exactOptional(),
  reducesTaxLiability: z
    .boolean()
    .meta({ description: 'Identifier of reduces tax liability' })
    .exactOptional(),
  calculationType: z
    .enum(['FixedAmount', 'PercentageOfGross'])
    .meta({
      description: 'determine the calculation type whether fixed amount or percentage of gross',
    })
    .exactOptional(),
  percentage: z.number().meta({ description: 'Percentage of gross' }).exactOptional(),
  subjectToNIC: z.boolean().meta({ description: 'Identifier of subject To NIC' }).exactOptional(),
  subjectToTax: z.boolean().meta({ description: 'Identifier of subject To Tax' }).exactOptional(),
  isReducedByBasicRate: z
    .boolean()
    .meta({ description: 'Identifier of reduced by basic rate applicable or not' })
    .exactOptional(),
  applyToPensionCalculations: z
    .boolean()
    .meta({ description: 'Identifier for apply to pension calculations' })
    .exactOptional(),
  isCalculatingOnQualifyingEarnings: z
    .boolean()
    .meta({ description: 'Identifier of calculating on qualifying earnings' })
    .exactOptional(),
  isPension: z
    .boolean()
    .meta({ description: 'Identifier of applicable for pension or not' })
    .exactOptional(),
})

export type Deduction = z.infer<typeof DeductionSchema>

export const DeductionsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  deductions: z.array(DeductionSchema).exactOptional(),
})

export type Deductions = z.infer<typeof DeductionsSchema>

export const DeductionObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  deduction: DeductionSchema.exactOptional(),
})

export type DeductionObject = z.infer<typeof DeductionObjectSchema>

export const StatutoryDeductionCategorySchema = z
  .enum([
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
  ])
  .meta({ description: 'Statutory Deduction Category' })

export type StatutoryDeductionCategory = z.infer<typeof StatutoryDeductionCategorySchema>

export const StatutoryDeductionSchema = z.object({
  id: z.uuid().meta({ description: 'The Xero identifier for earnings order' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the earnings order' }).exactOptional(),
  statutoryDeductionCategory: StatutoryDeductionCategorySchema.exactOptional(),
  liabilityAccountId: z
    .uuid()
    .meta({ description: 'Xero identifier for Liability Account' })
    .exactOptional(),
  currentRecord: z
    .boolean()
    .meta({ description: 'Identifier of a record is active or not.' })
    .exactOptional(),
})

export type StatutoryDeduction = z.infer<typeof StatutoryDeductionSchema>

export const StatutoryDeductionsSchema = z.array(StatutoryDeductionSchema)

export type StatutoryDeductions = z.infer<typeof StatutoryDeductionsSchema>

export const EarningsOrderSchema = z.object({
  id: z.uuid().meta({ description: 'Xero unique identifier for an earning rate' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the earning order' }),
  statutoryDeductionCategory: StatutoryDeductionCategorySchema.exactOptional(),
  liabilityAccountId: z
    .uuid()
    .meta({ description: 'Xero identifier for Liability Account' })
    .exactOptional(),
  currentRecord: z
    .boolean()
    .default(true)
    .meta({ description: 'Identifier of a record is active or not.' })
    .exactOptional(),
})

export type EarningsOrder = z.infer<typeof EarningsOrderSchema>

export const EarningsOrdersSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  statutoryDeductions: z.array(EarningsOrderSchema).exactOptional(),
})

export type EarningsOrders = z.infer<typeof EarningsOrdersSchema>

export const EarningsOrderObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  statutoryDeduction: EarningsOrderSchema.exactOptional(),
})

export type EarningsOrderObject = z.infer<typeof EarningsOrderObjectSchema>

export const EarningsRateSchema = z.object({
  earningsRateID: z
    .uuid()
    .meta({ description: 'Xero unique identifier for an earning rate' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the earning rate' }),
  earningsType: z
    .enum([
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
    ])
    .meta({
      description: 'Indicates how an employee will be paid when taking this type of earning',
    }),
  rateType: z
    .enum(['RatePerUnit', 'MultipleOfOrdinaryEarningsRate', 'FixedAmount'])
    .meta({ description: 'Indicates the type of the earning rate' }),
  typeOfUnits: z.string().meta({ description: 'The type of units used to record earnings' }),
  currentRecord: z
    .boolean()
    .meta({ description: 'Indicates whether an earning type is active' })
    .exactOptional(),
  expenseAccountID: z
    .uuid()
    .meta({ description: 'The account that will be used for the earnings rate' }),
  ratePerUnit: z
    .number()
    .meta({
      description: 'Default rate per unit (optional). Only applicable if RateType is RatePerUnit',
    })
    .exactOptional(),
  multipleOfOrdinaryEarningsRate: z
    .number()
    .meta({
      description:
        'This is the multiplier used to calculate the rate per unit, based on the employee’s ordinary earnings rate. For example, for time and a half enter 1.5. Only applicable if RateType is MultipleOfOrdinaryEarningsRate',
    })
    .exactOptional(),
  fixedAmount: z
    .number()
    .meta({ description: 'Optional Fixed Rate Amount. Applicable for FixedAmount Rate' })
    .exactOptional(),
})

export type EarningsRate = z.infer<typeof EarningsRateSchema>

export const EarningsRatesSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  earningsRates: z.array(EarningsRateSchema).exactOptional(),
})

export type EarningsRates = z.infer<typeof EarningsRatesSchema>

export const EarningsRateObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  earningsRate: EarningsRateSchema.exactOptional(),
})

export type EarningsRateObject = z.infer<typeof EarningsRateObjectSchema>

export const LeaveTypeSchema = z.object({
  leaveID: z.uuid().meta({ description: 'Xero unique identifier for the leave' }).exactOptional(),
  leaveTypeID: z
    .uuid()
    .meta({ description: 'Xero unique identifier for the leave type' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the leave type' }),
  isPaidLeave: z
    .boolean()
    .meta({ description: 'Indicate that an employee will be paid when taking this type of leave' }),
  showOnPayslip: z
    .boolean()
    .meta({
      description:
        'Indicate that a balance for this leave type to be shown on the employee’s payslips',
    }),
  updatedDateUTC: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC timestamp of last update to the leave type note' })
    .exactOptional(),
  isActive: z
    .boolean()
    .meta({ description: 'Shows whether the leave type is active or not' })
    .exactOptional(),
  isStatutoryLeave: z
    .boolean()
    .meta({ description: 'Shows whether the leave type is a statutory leave type or not' })
    .exactOptional(),
})

export type LeaveType = z.infer<typeof LeaveTypeSchema>

export const LeaveTypesSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  leaveTypes: z.array(LeaveTypeSchema).exactOptional(),
})

export type LeaveTypes = z.infer<typeof LeaveTypesSchema>

export const LeaveTypeObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  leaveType: LeaveTypeSchema.exactOptional(),
})

export type LeaveTypeObject = z.infer<typeof LeaveTypeObjectSchema>

export const ReimbursementSchema = z.object({
  reimbursementID: z
    .uuid()
    .meta({ description: 'Xero unique identifier for a reimbursement' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the reimbursement' }),
  accountID: z
    .uuid()
    .meta({ description: 'Xero unique identifier for the account used for the reimbursement' }),
  currentRecord: z
    .boolean()
    .meta({ description: 'Indicates that whether the reimbursement is active' })
    .exactOptional(),
})

export type Reimbursement = z.infer<typeof ReimbursementSchema>

export const ReimbursementsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  reimbursements: z.array(ReimbursementSchema).exactOptional(),
})

export type Reimbursements = z.infer<typeof ReimbursementsSchema>

export const ReimbursementObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  reimbursement: ReimbursementSchema.exactOptional(),
})

export type ReimbursementObject = z.infer<typeof ReimbursementObjectSchema>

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

export const PayRunCalendarSchema = z.object({
  payrollCalendarID: z
    .uuid()
    .meta({ description: 'Xero unique identifier for the payroll calendar' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the calendar' }),
  calendarType: z
    .enum(['Weekly', 'Fortnightly', 'FourWeekly', 'Monthly', 'Annual', 'Quarterly'])
    .meta({ description: 'Type of the calendar' }),
  periodStartDate: z.iso.date().meta({ description: 'Period start date of the calendar' }),
  periodEndDate: z.iso
    .date()
    .meta({ description: 'Period end date of the calendar' })
    .exactOptional(),
  paymentDate: z.iso.date().meta({ description: 'Payment date of the calendar' }),
  updatedDateUTC: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UTC timestamp of the last update to the pay run calendar' })
    .exactOptional(),
})

export type PayRunCalendar = z.infer<typeof PayRunCalendarSchema>

export const PayRunCalendarsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  payRunCalendars: z.array(PayRunCalendarSchema).exactOptional(),
})

export type PayRunCalendars = z.infer<typeof PayRunCalendarsSchema>

export const PayRunCalendarObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  payRunCalendar: PayRunCalendarSchema.exactOptional(),
})

export type PayRunCalendarObject = z.infer<typeof PayRunCalendarObjectSchema>

export const BankAccountSchema = z.object({
  accountName: z.string().meta({ description: 'Bank account name (max length = 32)' }),
  accountNumber: z
    .string()
    .meta({ description: 'Bank account number (digits only; max length = 8)' }),
  sortCode: z.string().meta({ description: 'Bank account sort code (6 digits)' }),
})

export type BankAccount = z.infer<typeof BankAccountSchema>

export const PaymentMethodSchema = z.object({
  paymentMethod: z
    .enum(['Cheque', 'Electronically', 'Manual'])
    .meta({ description: 'The payment method code' }),
  bankAccounts: z.array(BankAccountSchema).exactOptional(),
})

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const PaymentMethodObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  paymentMethod: PaymentMethodSchema.exactOptional(),
})

export type PaymentMethodObject = z.infer<typeof PaymentMethodObjectSchema>

export const SalaryAndWageSchema = z.object({
  salaryAndWagesID: z
    .uuid()
    .meta({ description: 'Xero unique identifier for a salary and wages record' })
    .exactOptional(),
  earningsRateID: z.uuid().meta({ description: 'Xero unique identifier for an earnings rate' }),
  numberOfUnitsPerWeek: z
    .number()
    .meta({ description: 'The Number of Units per week for the corresponding salary and wages' }),
  ratePerUnit: z
    .number()
    .meta({ description: 'The rate of each unit for the corresponding salary and wages' })
    .exactOptional(),
  numberOfUnitsPerDay: z
    .number()
    .meta({ description: 'The Number of Units per day for the corresponding salary and wages' })
    .exactOptional(),
  effectiveFrom: z.iso
    .date()
    .meta({ description: 'The effective date of the corresponding salary and wages' }),
  annualSalary: z.number().meta({ description: 'The annual salary' }),
  status: z
    .enum(['Active', 'Pending', 'History'])
    .meta({ description: 'The current status of the corresponding salary and wages' }),
  paymentType: z
    .enum(['Salary', 'Hourly'])
    .meta({ description: 'The type of the payment of the corresponding salary and wages' }),
})

export type SalaryAndWage = z.infer<typeof SalaryAndWageSchema>

export const SalaryAndWagesSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  salaryAndWages: z.array(SalaryAndWageSchema).exactOptional(),
})

export type SalaryAndWages = z.infer<typeof SalaryAndWagesSchema>

export const SalaryAndWageObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  salaryAndWages: SalaryAndWageSchema.exactOptional(),
})

export type SalaryAndWageObject = z.infer<typeof SalaryAndWageObjectSchema>

export const EarningsLineSchema = z.object({
  earningsLineID: z
    .uuid()
    .meta({ description: 'Xero identifier for payroll earnings line' })
    .exactOptional(),
  earningsRateID: z
    .uuid()
    .meta({ description: 'Xero identifier for payroll earnings rate' })
    .exactOptional(),
  displayName: z
    .string()
    .meta({ description: 'name of earnings rate for display in UI' })
    .exactOptional(),
  ratePerUnit: z.number().meta({ description: 'Rate per unit for earnings line' }).exactOptional(),
  numberOfUnits: z.number().meta({ description: 'Earnings number of units' }).exactOptional(),
  fixedAmount: z
    .number()
    .meta({
      description: 'Earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
    })
    .exactOptional(),
  amount: z.number().meta({ description: 'The amount of the earnings line.' }).exactOptional(),
  isLinkedToTimesheet: z
    .boolean()
    .meta({
      description:
        'Identifies if the earnings is taken from the timesheet. False for earnings line',
    })
    .exactOptional(),
  isAverageDailyPayRate: z
    .boolean()
    .meta({ description: 'Identifies if the earnings is using an average daily pay rate' })
    .exactOptional(),
})

export type EarningsLine = z.infer<typeof EarningsLineSchema>

export const EarningsLinesSchema = z.array(EarningsLineSchema)

export type EarningsLines = z.infer<typeof EarningsLinesSchema>

export const LeaveEarningsLineSchema = z.object({
  earningsRateID: z
    .uuid()
    .meta({ description: 'Xero identifier for payroll leave earnings rate' })
    .exactOptional(),
  ratePerUnit: z
    .number()
    .meta({ description: 'Rate per unit for leave earnings line' })
    .exactOptional(),
  numberOfUnits: z.number().meta({ description: 'Leave earnings number of units' }).exactOptional(),
  fixedAmount: z
    .number()
    .meta({
      description:
        'Leave earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
    })
    .exactOptional(),
  amount: z.number().meta({ description: 'The amount of the earnings line.' }).exactOptional(),
  isLinkedToTimesheet: z
    .boolean()
    .meta({
      description:
        'Identifies if the leave earnings is taken from the timesheet. False for leave earnings line',
    })
    .exactOptional(),
})

export type LeaveEarningsLine = z.infer<typeof LeaveEarningsLineSchema>

export const LeaveEarningsLinesSchema = z.array(LeaveEarningsLineSchema)

export type LeaveEarningsLines = z.infer<typeof LeaveEarningsLinesSchema>

export const TimesheetEarningsLineSchema = z.object({
  earningsRateID: z
    .uuid()
    .meta({ description: 'Xero identifier for payroll timesheet earnings rate' })
    .exactOptional(),
  ratePerUnit: z
    .number()
    .meta({ description: 'Rate per unit for timesheet earnings line' })
    .exactOptional(),
  numberOfUnits: z
    .number()
    .meta({ description: 'Timesheet earnings number of units' })
    .exactOptional(),
  fixedAmount: z
    .number()
    .meta({
      description:
        'Timesheet earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
    })
    .exactOptional(),
  amount: z
    .number()
    .meta({ description: 'The amount of the timesheet earnings line.' })
    .exactOptional(),
  isLinkedToTimesheet: z
    .boolean()
    .meta({
      description:
        'Identifies if the timesheet earnings is taken from the timesheet. False for leave earnings line',
    })
    .exactOptional(),
})

export type TimesheetEarningsLine = z.infer<typeof TimesheetEarningsLineSchema>

export const TimesheetEarningsLinesSchema = z.array(TimesheetEarningsLineSchema)

export type TimesheetEarningsLines = z.infer<typeof TimesheetEarningsLinesSchema>

export const DeductionLineSchema = z.object({
  deductionTypeID: z
    .uuid()
    .meta({ description: 'Xero identifier for payroll deduction' })
    .exactOptional(),
  amount: z.number().meta({ description: 'The amount of the deduction line' }).exactOptional(),
  subjectToTax: z
    .boolean()
    .meta({ description: 'Identifies if the deduction is subject to tax' })
    .exactOptional(),
  percentage: z.number().meta({ description: 'Deduction rate percentage' }).exactOptional(),
})

export type DeductionLine = z.infer<typeof DeductionLineSchema>

export const DeductionLinesSchema = z.array(DeductionLineSchema)

export type DeductionLines = z.infer<typeof DeductionLinesSchema>

export const ReimbursementLineSchema = z.object({
  reimbursementTypeID: z
    .uuid()
    .meta({ description: 'Xero identifier for payroll reimbursement' })
    .exactOptional(),
  description: z.string().meta({ description: 'Reimbursement line description' }).exactOptional(),
  amount: z.number().meta({ description: 'Reimbursement amount' }).exactOptional(),
})

export type ReimbursementLine = z.infer<typeof ReimbursementLineSchema>

export const ReimbursementLinesSchema = z.array(ReimbursementLineSchema)

export type ReimbursementLines = z.infer<typeof ReimbursementLinesSchema>

export const LeaveAccrualLineSchema = z.object({
  leaveTypeID: z.uuid().meta({ description: 'Xero identifier for the Leave type' }).exactOptional(),
  numberOfUnits: z.number().meta({ description: 'Leave accrual number of units' }).exactOptional(),
})

export type LeaveAccrualLine = z.infer<typeof LeaveAccrualLineSchema>

export const LeaveAccrualLinesSchema = z.array(LeaveAccrualLineSchema)

export type LeaveAccrualLines = z.infer<typeof LeaveAccrualLinesSchema>

export const BenefitLineSchema = z.object({
  benefitTypeID: z
    .uuid()
    .meta({ description: 'Xero identifier for payroll benefit type' })
    .exactOptional(),
  displayName: z.string().meta({ description: 'Benefit display name' }).exactOptional(),
  amount: z.number().meta({ description: 'The amount of the benefit line.' }).exactOptional(),
  fixedAmount: z.number().meta({ description: 'Benefit fixed amount' }).exactOptional(),
  percentage: z.number().meta({ description: 'Benefit rate percentage' }).exactOptional(),
})

export type BenefitLine = z.infer<typeof BenefitLineSchema>

export const BenefitLinesSchema = z.array(BenefitLineSchema)

export type BenefitLines = z.infer<typeof BenefitLinesSchema>

export const PaymentLineSchema = z.object({
  paymentLineID: z
    .uuid()
    .meta({ description: 'Xero identifier for payroll payment line' })
    .exactOptional(),
  amount: z.number().meta({ description: 'The amount of the payment line' }).exactOptional(),
  accountNumber: z.string().meta({ description: 'The account number' }).exactOptional(),
  sortCode: z.string().meta({ description: 'The account sort code' }).exactOptional(),
  accountName: z.string().meta({ description: 'The account name' }).exactOptional(),
})

export type PaymentLine = z.infer<typeof PaymentLineSchema>

export const PaymentLinesSchema = z.array(PaymentLineSchema)

export type PaymentLines = z.infer<typeof PaymentLinesSchema>

export const TaxLineSchema = z.object({
  taxLineID: z.uuid().meta({ description: 'Xero identifier for payroll tax line' }).exactOptional(),
  description: z.string().meta({ description: 'Tax line description' }).exactOptional(),
  isEmployerTax: z
    .boolean()
    .meta({
      description:
        'Identifies if the amount is paid for by the employee or employer. True if employer pays the tax',
    })
    .exactOptional(),
  amount: z.number().meta({ description: 'The amount of the tax line' }).exactOptional(),
  globalTaxTypeID: z.string().meta({ description: 'Tax type ID' }).exactOptional(),
  manualAdjustment: z
    .boolean()
    .meta({ description: 'Identifies if the tax line is a manual adjustment' })
    .exactOptional(),
})

export type TaxLine = z.infer<typeof TaxLineSchema>

export const TaxLinesSchema = z.array(TaxLineSchema)

export type TaxLines = z.infer<typeof TaxLinesSchema>

export const CourtOrderLineSchema = z.object({
  courtOrderTypeID: z
    .uuid()
    .meta({ description: 'Xero identifier for payroll court order type' })
    .exactOptional(),
  amount: z.number().meta({ description: 'Amount' }).exactOptional(),
})

export type CourtOrderLine = z.infer<typeof CourtOrderLineSchema>

export const CourtOrderLinesSchema = z.array(CourtOrderLineSchema)

export type CourtOrderLines = z.infer<typeof CourtOrderLinesSchema>

export const PayslipSchema = z.object({
  paySlipID: z.uuid().meta({ description: 'The Xero identifier for a Payslip' }).exactOptional(),
  employeeID: z
    .uuid()
    .meta({ description: 'The Xero identifier for payroll employee' })
    .exactOptional(),
  payRunID: z
    .uuid()
    .meta({ description: 'The Xero identifier for the associated payrun' })
    .exactOptional(),
  lastEdited: z.iso
    .date()
    .meta({ description: 'The date payslip was last updated' })
    .exactOptional(),
  firstName: z.string().meta({ description: 'Employee first name' }).exactOptional(),
  lastName: z.string().meta({ description: 'Employee last name' }).exactOptional(),
  totalEarnings: z
    .number()
    .meta({ description: 'Total earnings before any deductions. Same as gross earnings for UK.' })
    .exactOptional(),
  grossEarnings: z
    .number()
    .meta({ description: 'Total earnings before any deductions. Same as total earnings for UK.' })
    .exactOptional(),
  totalPay: z.number().meta({ description: 'The employee net pay' }).exactOptional(),
  totalEmployerTaxes: z
    .number()
    .meta({ description: "The employer's tax obligation" })
    .exactOptional(),
  totalEmployeeTaxes: z
    .number()
    .meta({ description: "The part of an employee's earnings that is deducted for tax purposes" })
    .exactOptional(),
  totalDeductions: z
    .number()
    .meta({ description: "Total amount subtracted from an employee's earnings to reach total pay" })
    .exactOptional(),
  totalReimbursements: z
    .number()
    .meta({
      description:
        'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
    })
    .exactOptional(),
  totalCourtOrders: z
    .number()
    .meta({ description: "Total amounts required by law to subtract from the employee's earnings" })
    .exactOptional(),
  totalBenefits: z
    .number()
    .meta({
      description:
        'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
    })
    .exactOptional(),
  bacsHash: z.string().meta({ description: 'BACS Service User Number' }).exactOptional(),
  paymentMethod: z
    .enum(['Cheque', 'Electronically', 'Manual'])
    .meta({ description: 'The payment method code' })
    .exactOptional(),
  earningsLines: EarningsLinesSchema.exactOptional(),
  leaveEarningsLines: LeaveEarningsLinesSchema.exactOptional(),
  timesheetEarningsLines: TimesheetEarningsLinesSchema.exactOptional(),
  deductionLines: DeductionLinesSchema.exactOptional(),
  reimbursementLines: ReimbursementLinesSchema.exactOptional(),
  leaveAccrualLines: LeaveAccrualLinesSchema.exactOptional(),
  benefitLines: BenefitLinesSchema.exactOptional(),
  paymentLines: PaymentLinesSchema.exactOptional(),
  employeeTaxLines: TaxLinesSchema.exactOptional(),
  employerTaxLines: TaxLinesSchema.exactOptional(),
  courtOrderLines: CourtOrderLinesSchema.exactOptional(),
})

export type Payslip = z.infer<typeof PayslipSchema>

export const PayRunSchema = z.object({
  payRunID: z
    .uuid()
    .meta({ description: 'Xero unique identifier for the pay run' })
    .exactOptional(),
  payrollCalendarID: z
    .uuid()
    .meta({ description: 'Xero unique identifier for the payroll calendar' })
    .exactOptional(),
  periodStartDate: z.iso
    .date()
    .meta({ description: 'Period start date of the payroll calendar' })
    .exactOptional(),
  periodEndDate: z.iso
    .date()
    .meta({ description: 'Period end date of the payroll calendar' })
    .exactOptional(),
  paymentDate: z.iso.date().meta({ description: 'Payment date of the pay run' }).exactOptional(),
  totalCost: z.number().meta({ description: 'Total cost of the pay run' }).exactOptional(),
  totalPay: z.number().meta({ description: 'Total pay of the pay run' }).exactOptional(),
  payRunStatus: z.enum(['Draft', 'Posted']).meta({ description: 'Pay run status' }).exactOptional(),
  payRunType: z
    .enum(['Scheduled', 'Unscheduled', 'EarlierYearUpdate'])
    .meta({ description: 'Pay run type' })
    .exactOptional(),
  calendarType: z
    .enum(['Weekly', 'Fortnightly', 'FourWeekly', 'Monthly', 'Annual', 'Quarterly'])
    .meta({ description: 'Calendar type of the pay run' })
    .exactOptional(),
  postedDateTime: z.iso
    .date()
    .meta({ description: 'Posted date time of the pay run' })
    .exactOptional(),
  paySlips: z.array(PayslipSchema).exactOptional(),
})

export type PayRun = z.infer<typeof PayRunSchema>

export const PayRunsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  payRuns: z.array(PayRunSchema).exactOptional(),
})

export type PayRuns = z.infer<typeof PayRunsSchema>

export const PayRunObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  payRun: PayRunSchema.exactOptional(),
})

export type PayRunObject = z.infer<typeof PayRunObjectSchema>

export const PayslipObjectSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  paySlip: PayslipSchema.exactOptional(),
})

export type PayslipObject = z.infer<typeof PayslipObjectSchema>

export const PayslipsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  paySlips: z.array(PayslipSchema).exactOptional(),
})

export type Payslips = z.infer<typeof PayslipsSchema>

export const AccountSchema = z.object({
  accountID: z.uuid().meta({ description: 'The Xero identifier for Settings.' }).exactOptional(),
  type: z
    .enum([
      'BANK',
      'EMPLOYERSNIC',
      'NICLIABILITY',
      'PAYEECONTRIBUTION',
      'PAYELIABILITY',
      'WAGESPAYABLE',
      'WAGESEXPENSE',
    ])
    .meta({ description: 'The assigned AccountType' })
    .exactOptional(),
  code: z
    .string()
    .meta({ description: 'A unique 3 digit number for each Account' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the Account.' }).exactOptional(),
})

export type Account = z.infer<typeof AccountSchema>

export const AccountsSchema = z.object({ accounts: z.array(AccountSchema).exactOptional() })

export type Accounts = z.infer<typeof AccountsSchema>

export const SettingsSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  settings: AccountsSchema.exactOptional(),
})

export type Settings = z.infer<typeof SettingsSchema>

export const BankAccountsSchema = z.array(BankAccountSchema)

export type BankAccounts = z.infer<typeof BankAccountsSchema>

export const TrackingCategorySchema = z.object({
  employeeGroupsTrackingCategoryID: z
    .uuid()
    .meta({ description: 'The Xero identifier for Employee groups tracking category.' })
    .exactOptional(),
  timesheetTrackingCategoryID: z
    .uuid()
    .meta({ description: 'The Xero identifier for Timesheet tracking category.' })
    .exactOptional(),
})

export type TrackingCategory = z.infer<typeof TrackingCategorySchema>

export const TrackingCategoriesSchema = z.object({
  pagination: PaginationSchema.exactOptional(),
  problem: ProblemSchema.exactOptional(),
  trackingCategories: TrackingCategorySchema.exactOptional(),
})

export type TrackingCategories = z.infer<typeof TrackingCategoriesSchema>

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
  query: z.object({
    filter: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EmployeesSchema,
})

export const postEmployeesHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: EmployeeSchema,
  response: EmployeeObjectSchema,
})

export const getEmployeesEmployeeIDHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EmployeeObjectSchema,
})

export const putEmployeesEmployeeIDHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: EmployeeSchema,
  response: EmployeeObjectSchema,
})

export const postEmployeesEmployeeIDEmploymentHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: EmploymentSchema,
  response: EmploymentObjectSchema,
})

export const getEmployeesEmployeeIDTaxHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EmployeeTaxObjectSchema,
})

export const getEmployeesEmployeeIDUkopeningbalancesHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EmployeeOpeningBalancesObjectSchema,
})

export const putEmployeesEmployeeIDUkopeningbalancesHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: EmployeeOpeningBalancesSchema,
  response: EmployeeOpeningBalancesObjectSchema,
})

export const postEmployeesEmployeeIDUkopeningbalancesHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: EmployeeOpeningBalancesSchema,
  response: EmployeeOpeningBalancesObjectSchema,
})

export const getEmployeesEmployeeIDLeaveHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EmployeeLeavesSchema,
})

export const postEmployeesEmployeeIDLeaveHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: EmployeeLeaveSchema,
  response: EmployeeLeaveObjectSchema,
})

export const getEmployeesEmployeeIDLeaveLeaveIDHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    LeaveID: z.uuid().meta({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EmployeeLeaveObjectSchema,
})

export const putEmployeesEmployeeIDLeaveLeaveIDHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    LeaveID: z.uuid().meta({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: EmployeeLeaveSchema,
  response: EmployeeLeaveObjectSchema,
})

export const deleteEmployeesEmployeeIDLeaveLeaveIDHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    LeaveID: z.uuid().meta({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EmployeeLeaveObjectSchema,
})

export const getEmployeesEmployeeIDLeaveBalancesHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EmployeeLeaveBalancesSchema,
})

export const getEmployeesEmployeeIDStatutoryLeaveBalanceHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  query: z.object({
    LeaveType: z.string().exactOptional(),
    AsOfDate: z.iso.date().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EmployeeStatutoryLeaveBalanceObjectSchema,
})

export const getEmployeesEmployeeIDLeavePeriodsHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['00000000-0000-0000-0000-000000000000'] }),
  }),
  query: z.object({
    startDate: z.iso.date().exactOptional(),
    endDate: z.iso.date().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: LeavePeriodsSchema,
})

export const getEmployeesEmployeeIDLeaveTypesHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EmployeeLeaveTypesSchema,
})

export const postEmployeesEmployeeIDLeaveTypesHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: EmployeeLeaveTypeSchema,
  response: EmployeeLeaveTypeObjectSchema,
})

export const getEmployeesEmployeeIDPaymentMethodsHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: PaymentMethodObjectSchema,
})

export const postEmployeesEmployeeIDPaymentMethodsHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: PaymentMethodSchema,
  response: PaymentMethodObjectSchema,
})

export const getEmployeesEmployeeIDPayTemplatesHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EmployeePayTemplateObjectSchema,
})

export const postEmployeesEmployeeIDPayTemplatesEarningsHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: EarningsTemplateSchema,
  response: EarningsTemplateObjectSchema,
})

export const putEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    PayTemplateEarningID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: EarningsTemplateSchema,
  response: EarningsTemplateObjectSchema,
})

export const deleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDHandler =
  defineHandler({
    param: z.object({
      EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      PayTemplateEarningID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    }),
    header: z.object({ 'xero-tenant-id': z.string() }),
  })

export const postEmployeesEmployeeIDPaytemplateearningsHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: EarningsTemplatesSchema,
  response: EmployeePayTemplatesSchema,
})

export const getEmployeesEmployeeIDSalaryAndWagesHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: SalaryAndWagesSchema,
})

export const postEmployeesEmployeeIDSalaryAndWagesHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: SalaryAndWageSchema,
  response: SalaryAndWageObjectSchema,
})

export const getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    SalaryAndWagesID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: SalaryAndWagesSchema,
})

export const putEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    SalaryAndWagesID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: SalaryAndWageSchema,
  response: SalaryAndWageObjectSchema,
})

export const deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
    SalaryAndWagesID: z.uuid().meta({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
})

export const getStatutoryLeavesSummaryEmployeeIDHandler = defineHandler({
  param: z.object({
    EmployeeID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  query: z.object({ activeOnly: z.stringbool().exactOptional() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EmployeeStatutoryLeavesSummariesSchema,
})

export const postStatutoryLeavesSickHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: EmployeeStatutorySickLeaveSchema,
  response: EmployeeStatutorySickLeaveObjectSchema,
})

export const getStatutoryLeavesSickStatutorySickLeaveIDHandler = defineHandler({
  param: z.object({
    StatutorySickLeaveID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EmployeeStatutorySickLeaveObjectSchema,
})

export const getBenefitsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: BenefitsSchema,
})

export const postBenefitsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: BenefitSchema,
  response: BenefitObjectSchema,
})

export const getBenefitsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: BenefitObjectSchema,
})

export const getDeductionsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: DeductionsSchema,
})

export const postDeductionsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: DeductionSchema,
  response: DeductionObjectSchema,
})

export const getDeductionsDeductionIdHandler = defineHandler({
  param: z.object({ deductionId: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: DeductionObjectSchema,
})

export const getEarningsOrdersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EarningsOrdersSchema,
})

export const getEarningsOrdersIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EarningsOrderObjectSchema,
})

export const getEarningsRatesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EarningsRatesSchema,
})

export const postEarningsRatesHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: EarningsRateSchema,
  response: EarningsRateObjectSchema,
})

export const getEarningsRatesEarningsRateIDHandler = defineHandler({
  param: z.object({ EarningsRateID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: EarningsRateObjectSchema,
})

export const getLeaveTypesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ActiveOnly: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: LeaveTypesSchema,
})

export const postLeaveTypesHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: LeaveTypeSchema,
  response: LeaveTypeObjectSchema,
})

export const getLeaveTypesLeaveTypeIDHandler = defineHandler({
  param: z.object({ LeaveTypeID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: LeaveTypeObjectSchema,
})

export const getReimbursementsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReimbursementsSchema,
})

export const postReimbursementsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: ReimbursementSchema,
  response: ReimbursementObjectSchema,
})

export const getReimbursementsReimbursementIDHandler = defineHandler({
  param: z.object({ ReimbursementID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: ReimbursementObjectSchema,
})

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

export const getPayRunCalendarsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: PayRunCalendarsSchema,
})

export const postPayRunCalendarsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
  json: PayRunCalendarSchema,
  response: PayRunCalendarObjectSchema,
})

export const getPayRunCalendarsPayRunCalendarIDHandler = defineHandler({
  param: z.object({ PayRunCalendarID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: PayRunCalendarObjectSchema,
})

export const getPayRunsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    status: z.enum(['Draft', 'Posted']).exactOptional(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: PayRunsSchema,
})

export const getPayRunsPayRunIDHandler = defineHandler({
  param: z.object({ PayRunID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: PayRunObjectSchema,
})

export const getPayslipsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    PayRunID: z.uuid(),
  }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: PayslipsSchema,
})

export const getPayslipsPayslipIDHandler = defineHandler({
  param: z.object({ PayslipID: z.uuid() }),
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: PayslipObjectSchema,
})

export const getSettingsHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: SettingsSchema,
})

export const getSettingsTrackingCategoriesHandler = defineHandler({
  header: z.object({ 'xero-tenant-id': z.string() }),
  response: TrackingCategoriesSchema,
})
