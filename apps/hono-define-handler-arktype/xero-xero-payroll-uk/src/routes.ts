import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PaginationSchema = type({
  'page?': 'number.integer',
  'pageSize?': 'number.integer',
  'pageCount?': 'number.integer',
  'itemCount?': 'number.integer',
})

export type Pagination = typeof PaginationSchema.infer

export const InvalidFieldSchema = type({
  'name?': type('string').describe('The name of the field that caused the error'),
  'reason?': type('string').describe('The reason the error occurred'),
})

export type InvalidField = typeof InvalidFieldSchema.infer

export const ProblemSchema = type({
  'type?': type('string').describe('The type of error format'),
  'title?': type('string').describe('The type of the error'),
  'status?': type('string').describe('The error status code'),
  'detail?': type('string').describe('A description of the error'),
  'instance?': 'string',
  'invalidFields?': type(InvalidFieldSchema).array(),
}).describe('The object returned for a bad request')

export type Problem = typeof ProblemSchema.infer

export const AddressSchema = type({
  addressLine1: type('string').describe('Address line 1 for employee home address'),
  'addressLine2?': type('string').describe('Address line 2 for employee home address'),
  city: type('string').describe('Suburb for employee home address'),
  postCode: type('string').describe('PostCode for employee home address'),
  'countryName?': type('string').describe('Country of HomeAddress'),
})

export type Address = typeof AddressSchema.infer

export const NICategoryLetterSchema = type
  .enumerated('A', 'B', 'C', 'F', 'H', 'I', 'J', 'L', 'M', 'S', 'V', 'X', 'Z', 'D', 'E', 'K', 'N')
  .describe("The employee's NI Category letter.")

export type NICategoryLetter = typeof NICategoryLetterSchema.infer

export const NICategorySchema = type(
  type({
    'niCategory?': "'F' | 'I' | 'L' | 'S' | 'N' | 'E' | 'D' | 'K'",
    workplacePostcode: 'unknown',
  }),
).or(type({ 'niCategory?': "'V'", dateFirstEmployedAsCivilian: 'unknown' }))

export type NICategory = typeof NICategorySchema.infer

export const EmploymentStatusSchema = type(
  "'Employee' | 'Worker' | 'Unspecified' | 'OffPayrollWorker'",
).describe('The employment status of the employee.')

export type EmploymentStatus = typeof EmploymentStatusSchema.infer

export const ContractTypeSchema = type(
  "'FullTime' | 'PartTime' | 'ZeroHour' | 'Unspecified'",
).describe('The contract type of the employee.')

export type ContractType = typeof ContractTypeSchema.infer

export const DevelopmentalRoleDetailsSchema = type({
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The start date of the developmental role'),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The end date of the developmental role'),
  developmentalRole: type('string').describe(
    'The developmental role type - "Apprentice" is the only supported role currently',
  ),
  'publicKey?': type('string.uuid').describe(
    'The public key of the developmental role. Public key is required if the intention is to edit an existing developmental role. If no key is supplied a new developmental role will be created',
  ),
})

export type DevelopmentalRoleDetails = typeof DevelopmentalRoleDetailsSchema.infer

export const ContractsSchema = type({
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The contract start date of the employee. This will be locked once an employee has been paid and cannot be changed (YYYY-MM-DD)',
  ),
  employmentStatus: EmploymentStatusSchema,
  contractType: ContractTypeSchema,
  'publicKey?': type('string.uuid').describe(
    'The public key of the contract. Public key is required if the intention is to edit an existing contract. If no key is supplied a new contract will be created',
  ),
  'isFixedTerm?': type('boolean').describe(
    'describes whether the contract is fixed term (required if trying to create Fixed term contract)',
  ),
  'fixedTermEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The fixed term end date of the employee. Not required if isFixedTerm is false or not provided (required if trying to create Fixed term contract)',
  ),
  'developmentalRoleDetails?': DevelopmentalRoleDetailsSchema,
})

export type Contracts = typeof ContractsSchema.infer

export const EmployeeSchema = type({
  'employeeID?': type('string.uuid').describe('Xero unique identifier for the employee'),
  title: type('string').describe('Title of the employee'),
  firstName: type('string').describe('First name of employee'),
  lastName: type('string').describe('Last name of employee'),
  dateOfBirth: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of birth of the employee (YYYY-MM-DD)'),
  address: AddressSchema,
  'email?': type('string').describe('The email address for the employee'),
  gender: type("'M' | 'F'").describe('The employee’s gender'),
  'phoneNumber?': type('string').describe('Employee phone number'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Employment start date of the employee at the time it was requested'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Employment end date of the employee at the time it was requested'),
  'payrollCalendarID?': type('string.uuid').describe(
    'Xero unique identifier for the payroll calendar of the employee',
  ),
  'updatedDateUTC?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC timestamp of last update to the employee'),
  'createdDateUTC?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC timestamp when the employee was created in Xero'),
  'niCategory?': NICategoryLetterSchema,
  'niCategories?': type(NICategorySchema).array().describe("The employee's NI categories"),
  'nationalInsuranceNumber?': type('string').describe('National insurance number of the employee'),
  'isOffPayrollWorker?': type('boolean').describe('Whether the employee is an off payroll worker'),
  'contracts?': type(ContractsSchema).array().describe("The employee's contracts"),
})

export type Employee = typeof EmployeeSchema.infer

export const EmployeesSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'employees?': type(EmployeeSchema).array(),
})

export type Employees = typeof EmployeesSchema.infer

export const EmployeeObjectSchema = type({
  'pagination?': PaginationSchema,
  'employee?': EmployeeSchema,
  'problem?': ProblemSchema,
})

export type EmployeeObject = typeof EmployeeObjectSchema.infer

export const EmploymentSchema = type({
  payrollCalendarID: type('string.uuid').describe(
    'Xero unique identifier for the payroll calendar of the employee',
  ),
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Start date of the employment (YYYY-MM-DD)'),
  employeeNumber: type('string').describe('The employment number of the employee'),
  'niCategory?': NICategoryLetterSchema,
  niCategories: type(NICategorySchema).array().describe("The employee's NI categories"),
  'contracts?': type(ContractsSchema).array().describe("The employee's contracts"),
})

export type Employment = typeof EmploymentSchema.infer

export const EmploymentObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'employment?': EmploymentSchema,
})

export type EmploymentObject = typeof EmploymentObjectSchema.infer

export const EmployeeTaxSchema = type({
  'starterType?': type('string').describe('The Starter type.'),
  'starterDeclaration?': type('string').describe('Starter declaration.'),
  'taxCode?': type('string').describe('The Tax code.'),
  'w1M1?': type('boolean').describe('Describes whether the tax settings is W1M1'),
  'previousTaxablePay?': type('number').describe('The previous taxable pay'),
  'previousTaxPaid?': type('number').describe('The tax amount previously paid'),
  'studentLoanDeduction?': type('string').describe("The employee's student loan deduction type"),
  'hasPostGraduateLoans?': type('boolean').describe(
    'Describes whether the employee has post graduate loans',
  ),
  'isDirector?': type('boolean').describe('Describes whether the employee is director'),
  'directorshipStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The directorship start date'),
  'nicCalculationMethod?': type('string').describe('NICs calculation method'),
})

export type EmployeeTax = typeof EmployeeTaxSchema.infer

export const EmployeeTaxObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'employeeTax?': EmployeeTaxSchema,
})

export type EmployeeTaxObject = typeof EmployeeTaxObjectSchema.infer

export const EmployeeOpeningBalancesSchema = type({
  'statutoryAdoptionPay?': type('number').describe(
    'The total accumulated statutory adoption pay amount received by the employee for current fiscal year to date',
  ),
  'statutoryMaternityPay?': type('number').describe(
    'The total accumulated statutory maternity pay amount received by the employee for current fiscal year to date',
  ),
  'statutoryPaternityPay?': type('number').describe(
    'The total accumulated statutory paternity pay amount received by the employee for current fiscal year to date',
  ),
  'statutorySharedParentalPay?': type('number').describe(
    'The total accumulated statutory shared parental pay amount received by the employee for current fiscal year to date',
  ),
  'statutorySickPay?': type('number').describe(
    'The total accumulated statutory sick pay amount received by the employee for current fiscal year to date',
  ),
  'priorEmployeeNumber?': type('number').describe(
    "The unique employee number issued by the employee's former employer",
  ),
})

export type EmployeeOpeningBalances = typeof EmployeeOpeningBalancesSchema.infer

export const EmployeeOpeningBalancesObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'openingBalances?': EmployeeOpeningBalancesSchema,
})

export type EmployeeOpeningBalancesObject = typeof EmployeeOpeningBalancesObjectSchema.infer

export const LeavePeriodSchema = type({
  'periodStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The Pay Period Start Date (YYYY-MM-DD)'),
  'periodEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The Pay Period End Date (YYYY-MM-DD)'),
  'numberOfUnits?': type('number').describe('The Number of Units for the leave'),
  'periodStatus?': type("'Approved' | 'Completed'").describe('Period Status'),
})

export type LeavePeriod = typeof LeavePeriodSchema.infer

export const EmployeeLeaveSchema = type({
  'leaveID?': type('string.uuid').describe('The Xero identifier for LeaveType'),
  leaveTypeID: type('string.uuid').describe('The Xero identifier for LeaveType'),
  description: type('string').describe('The description of the leave  (max length = 50)'),
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Start date of the leave (YYYY-MM-DD)'),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date of the leave (YYYY-MM-DD)'),
  'periods?': type(LeavePeriodSchema)
    .array()
    .describe(
      'The leave period information. The StartDate, EndDate and NumberOfUnits needs to be specified when you do not want to calculate NumberOfUnits automatically. Using incorrect period StartDate and EndDate will result in automatic computation of the NumberOfUnits.',
    ),
  'updatedDateUTC?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC timestamp of last update to the leave type note'),
})

export type EmployeeLeave = typeof EmployeeLeaveSchema.infer

export const EmployeeLeavesSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'leave?': type(EmployeeLeaveSchema).array(),
})

export type EmployeeLeaves = typeof EmployeeLeavesSchema.infer

export const EmployeeLeaveObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'leave?': EmployeeLeaveSchema,
})

export type EmployeeLeaveObject = typeof EmployeeLeaveObjectSchema.infer

export const LeavePeriodsSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'periods?': type(LeavePeriodSchema).array(),
})

export type LeavePeriods = typeof LeavePeriodsSchema.infer

export const EmployeeLeaveBalanceSchema = type({
  'name?': type('string').describe('Name of the leave type.'),
  'leaveTypeID?': type('string.uuid').describe('The Xero identifier for leave type'),
  'balance?': type('number').describe(
    'The employees current balance for the corresponding leave type.',
  ),
  'typeOfUnits?': type('string').describe('The type of the units of the leave.'),
})

export type EmployeeLeaveBalance = typeof EmployeeLeaveBalanceSchema.infer

export const EmployeeLeaveBalancesSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'leaveBalances?': type(EmployeeLeaveBalanceSchema).array(),
})

export type EmployeeLeaveBalances = typeof EmployeeLeaveBalancesSchema.infer

export const EmployeeStatutoryLeaveBalanceSchema = type({
  'leaveType?': type(
    "'Sick' | 'Adoption' | 'Maternity' | 'Paternity' | 'Sharedparental' | 'Bereavement' | 'NeonatalCare'",
  ).describe('The type of statutory leave'),
  'balanceRemaining?': type('number').describe(
    'The balance remaining for the corresponding leave type as of specified date.',
  ),
  'units?': type("'Hours'").describe('The units will be "Hours"'),
})

export type EmployeeStatutoryLeaveBalance = typeof EmployeeStatutoryLeaveBalanceSchema.infer

export const EmployeeStatutoryLeaveBalanceObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'leaveBalance?': EmployeeStatutoryLeaveBalanceSchema,
})

export type EmployeeStatutoryLeaveBalanceObject =
  typeof EmployeeStatutoryLeaveBalanceObjectSchema.infer

export const EmployeeStatutoryLeaveSummarySchema = type({
  'statutoryLeaveID?': type('string.uuid').describe(
    'The unique identifier (guid) of a statutory leave.',
  ),
  'employeeID?': type('string.uuid').describe('The unique identifier (guid) of the employee'),
  'type?': type(
    "'Sick' | 'Adoption' | 'Maternity' | 'Paternity' | 'Sharedparental' | 'Bereavement' | 'NeonatalCare' | 'BereavementNire'",
  ).describe('The category of statutory leave'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date when the leave starts'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date when the leave ends'),
  'isEntitled?': type('boolean').describe('Whether the leave was entitled to receive payment'),
  'status?': type("'Pending' | 'In-Progress' | 'Completed'").describe('The status of the leave'),
})

export type EmployeeStatutoryLeaveSummary = typeof EmployeeStatutoryLeaveSummarySchema.infer

export const EmployeeStatutoryLeavesSummariesSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'statutoryLeaves?': type(EmployeeStatutoryLeaveSummarySchema).array(),
})

export type EmployeeStatutoryLeavesSummaries = typeof EmployeeStatutoryLeavesSummariesSchema.infer

export const EmployeeStatutorySickLeaveSchema = type({
  'statutoryLeaveID?': type('string.uuid').describe(
    'The unique identifier (guid) of a statutory leave',
  ),
  employeeID: type('string.uuid').describe('The unique identifier (guid) of the employee'),
  leaveTypeID: type('string.uuid').describe(
    'The unique identifier (guid) of the "Statutory Sick Leave (non-pensionable)" pay item',
  ),
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date when the leave starts'),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date when the leave ends'),
  'type?': type('string').describe('the type of statutory leave'),
  'status?': type('string').describe('the type of statutory leave'),
  workPattern: type('string[]').describe(
    'The days of the work week the employee is scheduled to work at the time the leave is taken',
  ),
  isPregnancyRelated: type('boolean').describe('Whether the sick leave was pregnancy related'),
  sufficientNotice: type('boolean').describe(
    'Whether the employee provided sufficient notice and documentation as required by the employer supporting the sick leave request',
  ),
  'isEntitled?': type('boolean').describe('Whether the leave was entitled to receive payment'),
  'entitlementWeeksRequested?': type('number').describe('The amount of requested time (in weeks)'),
  'entitlementWeeksQualified?': type('number').describe(
    'The amount of statutory sick leave time off (in weeks) that is available to take at the time the leave was requested',
  ),
  'entitlementWeeksRemaining?': type('number').describe(
    'A calculated amount of time (in weeks) that remains for the statutory sick leave period',
  ),
  'overlapsWithOtherLeave?': type('boolean').describe(
    "Whether another leave (Paternity, Shared Parental specifically) occurs during the requested leave's period. While this is allowed it could affect payment amounts",
  ),
  'entitlementFailureReasons?': type(
    "'UnableToCalculateAwe' | 'AweLowerThanLel' | 'NotQualifiedInPreviousPiw' | 'ExceededMaximumEntitlementWeeksOfSsp' | 'ExceededMaximumDurationOfPiw' | 'SufficientNoticeNotGiven'",
  )
    .array()
    .describe(
      'If the leave requested was considered "not entitled", the reasons why are listed here.',
    ),
})

export type EmployeeStatutorySickLeave = typeof EmployeeStatutorySickLeaveSchema.infer

export const EmployeeStatutorySickLeavesSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'statutorySickLeave?': type(EmployeeStatutorySickLeaveSchema).array(),
})

export type EmployeeStatutorySickLeaves = typeof EmployeeStatutorySickLeavesSchema.infer

export const EmployeeStatutorySickLeaveObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'statutorySickLeave?': EmployeeStatutorySickLeaveSchema,
})

export type EmployeeStatutorySickLeaveObject = typeof EmployeeStatutorySickLeaveObjectSchema.infer

export const EmployeeLeaveTypeSchema = type({
  leaveTypeID: type('string.uuid').describe('The Xero identifier for leave type'),
  scheduleOfAccrual: type(
    "'BeginningOfCalendarYear' | 'OnAnniversaryDate' | 'EachPayPeriod' | 'OnHourWorked'",
  ).describe('The schedule of accrual'),
  'hoursAccruedAnnually?': type('number').describe(
    'The number of hours accrued for the leave annually. This is 0 when the scheduleOfAccrual chosen is "OnHourWorked"',
  ),
  'maximumToAccrue?': type('number').describe(
    'The maximum number of hours that can be accrued for the leave',
  ),
  'openingBalance?': type('number').describe(
    'The initial number of hours assigned when the leave was added to the employee',
  ),
  'rateAccruedHourly?': type('number').describe(
    'The number of hours added to the leave balance for every hour worked by the employee. This is normally 0, unless the scheduleOfAccrual chosen is "OnHourWorked"',
  ),
  'scheduleOfAccrualDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The date when an employee becomes entitled to their accrual. Only applicable when scheduleOfAccrual is "OnAnniversaryDate"',
  ),
})

export type EmployeeLeaveType = typeof EmployeeLeaveTypeSchema.infer

export const EmployeeLeaveTypesSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'leaveTypes?': type(EmployeeLeaveTypeSchema).array(),
})

export type EmployeeLeaveTypes = typeof EmployeeLeaveTypesSchema.infer

export const EmployeeLeaveTypeObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'leaveType?': EmployeeLeaveTypeSchema,
})

export type EmployeeLeaveTypeObject = typeof EmployeeLeaveTypeObjectSchema.infer

export const EarningsTemplateSchema = type({
  'payTemplateEarningID?': type('string.uuid').describe(
    'The Xero identifier for the earnings template',
  ),
  'ratePerUnit?': type('number').describe('The rate per unit'),
  'numberOfUnits?': type('number').describe('The rate per unit'),
  'fixedAmount?': type('number').describe('The fixed amount per period'),
  'earningsRateID?': type('string.uuid').describe('The corresponding earnings rate identifier'),
  'name?': type('string').describe('The read-only name of the Earning Template.'),
})

export type EarningsTemplate = typeof EarningsTemplateSchema.infer

export const EarningsTemplatesSchema = type(EarningsTemplateSchema).array()

export type EarningsTemplates = typeof EarningsTemplatesSchema.infer

export const EmployeePayTemplateSchema = type({
  'employeeID?': type('string.uuid').describe('Unique identifier for the employee'),
  earningTemplates: EarningsTemplatesSchema,
})

export type EmployeePayTemplate = typeof EmployeePayTemplateSchema.infer

export const EmployeePayTemplateObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'payTemplate?': EmployeePayTemplateSchema,
})

export type EmployeePayTemplateObject = typeof EmployeePayTemplateObjectSchema.infer

export const EmployeePayTemplatesSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'earningTemplates?': EarningsTemplatesSchema,
})

export type EmployeePayTemplates = typeof EmployeePayTemplatesSchema.infer

export const EarningsTemplateObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'earningTemplate?': EarningsTemplateSchema,
})

export type EarningsTemplateObject = typeof EarningsTemplateObjectSchema.infer

export const BenefitSchema = type({
  'id?': type('string.uuid').describe('unique identifier in Xero'),
  name: type('string').describe('Name of the employer pension'),
  category: type("'StakeholderPension' | 'Other'").describe(
    'Category type of the employer pension',
  ),
  liabilityAccountId: type('string.uuid').describe('Xero identifier for Liability Account'),
  expenseAccountId: type('string.uuid').describe('Xero identifier for Expense Account'),
  'standardAmount?': type('number').describe('Standard amount of the employer pension'),
  percentage: type('number').describe('Percentage of gross of the employer pension'),
  calculationType: type("'FixedAmount' | 'PercentageOfGross'").describe(
    'Calculation Type of the employer pension (FixedAmount or PercentageOfGross).',
  ),
  'currentRecord?': type('boolean').describe('Identifier of a record is active or not.'),
  'subjectToNIC?': type('boolean').describe('Identifier of subject To NIC'),
  'subjectToPension?': type('boolean').describe('Identifier of subject To pension'),
  'subjectToTax?': type('boolean').describe('Identifier of subject To Tax'),
  'isCalculatingOnQualifyingEarnings?': type('boolean').describe(
    'Identifier of calculating on qualifying earnings',
  ),
  'showBalanceToEmployee?': type('boolean').describe('display the balance to employee'),
})

export type Benefit = typeof BenefitSchema.infer

export const BenefitsSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'benefits?': type(BenefitSchema).array(),
})

export type Benefits = typeof BenefitsSchema.infer

export const BenefitObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'benefit?': BenefitSchema,
})

export type BenefitObject = typeof BenefitObjectSchema.infer

export const DeductionSchema = type({
  'deductionId?': type('string.uuid').describe('The Xero identifier for Deduction'),
  deductionName: type('string').describe('Name of the deduction'),
  'deductionCategory?': type(
    "'CapitalContributions' | 'ChildCareVoucher' | 'MakingGood' | 'PostgraduateLoanDeductions' | 'PrivateUsePayments' | 'SalarySacrifice' | 'StakeholderPension' | 'StakeholderPensionPostTax' | 'StudentLoanDeductions' | 'UkOther'",
  ).describe('Deduction Category type'),
  liabilityAccountId: type('string.uuid').describe('Xero identifier for Liability Account'),
  'currentRecord?': type('boolean').describe('Identifier of a record is active or not.'),
  'standardAmount?': type('number').describe('Standard amount of the deduction'),
  'reducesSuperLiability?': type('boolean').describe('Identifier of reduces super liability'),
  'reducesTaxLiability?': type('boolean').describe('Identifier of reduces tax liability'),
  'calculationType?': type("'FixedAmount' | 'PercentageOfGross'").describe(
    'determine the calculation type whether fixed amount or percentage of gross',
  ),
  'percentage?': type('number').describe('Percentage of gross'),
  'subjectToNIC?': type('boolean').describe('Identifier of subject To NIC'),
  'subjectToTax?': type('boolean').describe('Identifier of subject To Tax'),
  'isReducedByBasicRate?': type('boolean').describe(
    'Identifier of reduced by basic rate applicable or not',
  ),
  'applyToPensionCalculations?': type('boolean').describe(
    'Identifier for apply to pension calculations',
  ),
  'isCalculatingOnQualifyingEarnings?': type('boolean').describe(
    'Identifier of calculating on qualifying earnings',
  ),
  'isPension?': type('boolean').describe('Identifier of applicable for pension or not'),
})

export type Deduction = typeof DeductionSchema.infer

export const DeductionsSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'deductions?': type(DeductionSchema).array(),
})

export type Deductions = typeof DeductionsSchema.infer

export const DeductionObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'deduction?': DeductionSchema,
})

export type DeductionObject = typeof DeductionObjectSchema.infer

export const StatutoryDeductionCategorySchema = type(
  "'AdditionalStudentLoan' | 'ChildSupport' | 'CourtFines' | 'Creditor' | 'FederalLevy' | 'InlandRevenueArrears' | 'KiwiSaver' | 'MsdRepayments' | 'NonPriorityOrder' | 'PriorityOrder' | 'TableBased' | 'StudentLoan' | 'VoluntaryStudentLoan' | 'USChildSupport'",
).describe('Statutory Deduction Category')

export type StatutoryDeductionCategory = typeof StatutoryDeductionCategorySchema.infer

export const StatutoryDeductionSchema = type({
  'id?': type('string.uuid').describe('The Xero identifier for earnings order'),
  'name?': type('string').describe('Name of the earnings order'),
  'statutoryDeductionCategory?': StatutoryDeductionCategorySchema,
  'liabilityAccountId?': type('string.uuid').describe('Xero identifier for Liability Account'),
  'currentRecord?': type('boolean').describe('Identifier of a record is active or not.'),
})

export type StatutoryDeduction = typeof StatutoryDeductionSchema.infer

export const StatutoryDeductionsSchema = type(StatutoryDeductionSchema).array()

export type StatutoryDeductions = typeof StatutoryDeductionsSchema.infer

export const EarningsOrderSchema = type({
  'id?': type('string.uuid').describe('Xero unique identifier for an earning rate'),
  name: type('string').describe('Name of the earning order'),
  'statutoryDeductionCategory?': StatutoryDeductionCategorySchema,
  'liabilityAccountId?': type('string.uuid').describe('Xero identifier for Liability Account'),
  'currentRecord?': type('boolean').describe('Identifier of a record is active or not.'),
})

export type EarningsOrder = typeof EarningsOrderSchema.infer

export const EarningsOrdersSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'statutoryDeductions?': type(EarningsOrderSchema).array(),
})

export type EarningsOrders = typeof EarningsOrdersSchema.infer

export const EarningsOrderObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'statutoryDeduction?': EarningsOrderSchema,
})

export type EarningsOrderObject = typeof EarningsOrderObjectSchema.infer

export const EarningsRateSchema = type({
  'earningsRateID?': type('string.uuid').describe('Xero unique identifier for an earning rate'),
  name: type('string').describe('Name of the earning rate'),
  earningsType: type
    .enumerated(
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
    )
    .describe('Indicates how an employee will be paid when taking this type of earning'),
  rateType: type("'RatePerUnit' | 'MultipleOfOrdinaryEarningsRate' | 'FixedAmount'").describe(
    'Indicates the type of the earning rate',
  ),
  typeOfUnits: type('string').describe('The type of units used to record earnings'),
  'currentRecord?': type('boolean').describe('Indicates whether an earning type is active'),
  expenseAccountID: type('string.uuid').describe(
    'The account that will be used for the earnings rate',
  ),
  'ratePerUnit?': type('number').describe(
    'Default rate per unit (optional). Only applicable if RateType is RatePerUnit',
  ),
  'multipleOfOrdinaryEarningsRate?': type('number').describe(
    'This is the multiplier used to calculate the rate per unit, based on the employee’s ordinary earnings rate. For example, for time and a half enter 1.5. Only applicable if RateType is MultipleOfOrdinaryEarningsRate',
  ),
  'fixedAmount?': type('number').describe(
    'Optional Fixed Rate Amount. Applicable for FixedAmount Rate',
  ),
})

export type EarningsRate = typeof EarningsRateSchema.infer

export const EarningsRatesSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'earningsRates?': type(EarningsRateSchema).array(),
})

export type EarningsRates = typeof EarningsRatesSchema.infer

export const EarningsRateObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'earningsRate?': EarningsRateSchema,
})

export type EarningsRateObject = typeof EarningsRateObjectSchema.infer

export const LeaveTypeSchema = type({
  'leaveID?': type('string.uuid').describe('Xero unique identifier for the leave'),
  'leaveTypeID?': type('string.uuid').describe('Xero unique identifier for the leave type'),
  name: type('string').describe('Name of the leave type'),
  isPaidLeave: type('boolean').describe(
    'Indicate that an employee will be paid when taking this type of leave',
  ),
  showOnPayslip: type('boolean').describe(
    'Indicate that a balance for this leave type to be shown on the employee’s payslips',
  ),
  'updatedDateUTC?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC timestamp of last update to the leave type note'),
  'isActive?': type('boolean').describe('Shows whether the leave type is active or not'),
  'isStatutoryLeave?': type('boolean').describe(
    'Shows whether the leave type is a statutory leave type or not',
  ),
})

export type LeaveType = typeof LeaveTypeSchema.infer

export const LeaveTypesSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'leaveTypes?': type(LeaveTypeSchema).array(),
})

export type LeaveTypes = typeof LeaveTypesSchema.infer

export const LeaveTypeObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'leaveType?': LeaveTypeSchema,
})

export type LeaveTypeObject = typeof LeaveTypeObjectSchema.infer

export const ReimbursementSchema = type({
  'reimbursementID?': type('string.uuid').describe('Xero unique identifier for a reimbursement'),
  name: type('string').describe('Name of the reimbursement'),
  accountID: type('string.uuid').describe(
    'Xero unique identifier for the account used for the reimbursement',
  ),
  'currentRecord?': type('boolean').describe('Indicates that whether the reimbursement is active'),
})

export type Reimbursement = typeof ReimbursementSchema.infer

export const ReimbursementsSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'reimbursements?': type(ReimbursementSchema).array(),
})

export type Reimbursements = typeof ReimbursementsSchema.infer

export const ReimbursementObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'reimbursement?': ReimbursementSchema,
})

export type ReimbursementObject = typeof ReimbursementObjectSchema.infer

export const TimesheetLineSchema = type({
  'timesheetLineID?': type('string.uuid').describe('The Xero identifier for a Timesheet Line'),
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The Date that this Timesheet Line is for (YYYY-MM-DD)'),
  earningsRateID: type('string.uuid').describe(
    'The Xero identifier for the Earnings Rate that the Timesheet is for',
  ),
  'trackingItemID?': type('string.uuid').describe(
    'The Xero identifier for the Tracking Item that the Timesheet is for',
  ),
  numberOfUnits: type('number').describe('The Number of Units of the Timesheet Line'),
})

export type TimesheetLine = typeof TimesheetLineSchema.infer

export const TimesheetLinesSchema = type(TimesheetLineSchema).array()

export type TimesheetLines = typeof TimesheetLinesSchema.infer

export const TimesheetSchema = type({
  'timesheetID?': type('string.uuid').describe('The Xero identifier for a Timesheet'),
  payrollCalendarID: type('string.uuid').describe(
    'The Xero identifier for the Payroll Calendar that the Timesheet applies to',
  ),
  employeeID: type('string.uuid').describe(
    'The Xero identifier for the Employee that the Timesheet is for',
  ),
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The Start Date of the Timesheet period (YYYY-MM-DD)'),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The End Date of the Timesheet period (YYYY-MM-DD)'),
  'status?': type("'Draft' | 'Approved' | 'Completed'").describe('Status of the timesheet'),
  'totalHours?': type('number').describe('The Total Hours of the Timesheet'),
  'updatedDateUTC?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The UTC date time that the Timesheet was last updated'),
  'timesheetLines?': TimesheetLinesSchema,
})

export type Timesheet = typeof TimesheetSchema.infer

export const TimesheetsSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'timesheets?': type(TimesheetSchema).array(),
})

export type Timesheets = typeof TimesheetsSchema.infer

export const TimesheetObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'timesheet?': TimesheetSchema,
})

export type TimesheetObject = typeof TimesheetObjectSchema.infer

export const TimesheetLineObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'timesheetLine?': TimesheetLineSchema,
})

export type TimesheetLineObject = typeof TimesheetLineObjectSchema.infer

export const PayRunCalendarSchema = type({
  'payrollCalendarID?': type('string.uuid').describe(
    'Xero unique identifier for the payroll calendar',
  ),
  name: type('string').describe('Name of the calendar'),
  calendarType: type(
    "'Weekly' | 'Fortnightly' | 'FourWeekly' | 'Monthly' | 'Annual' | 'Quarterly'",
  ).describe('Type of the calendar'),
  periodStartDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Period start date of the calendar'),
  'periodEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Period end date of the calendar'),
  paymentDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Payment date of the calendar'),
  'updatedDateUTC?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UTC timestamp of the last update to the pay run calendar'),
})

export type PayRunCalendar = typeof PayRunCalendarSchema.infer

export const PayRunCalendarsSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'payRunCalendars?': type(PayRunCalendarSchema).array(),
})

export type PayRunCalendars = typeof PayRunCalendarsSchema.infer

export const PayRunCalendarObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'payRunCalendar?': PayRunCalendarSchema,
})

export type PayRunCalendarObject = typeof PayRunCalendarObjectSchema.infer

export const BankAccountSchema = type({
  accountName: type('string').describe('Bank account name (max length = 32)'),
  accountNumber: type('string').describe('Bank account number (digits only; max length = 8)'),
  sortCode: type('string').describe('Bank account sort code (6 digits)'),
})

export type BankAccount = typeof BankAccountSchema.infer

export const PaymentMethodSchema = type({
  paymentMethod: type("'Cheque' | 'Electronically' | 'Manual'").describe('The payment method code'),
  'bankAccounts?': type(BankAccountSchema).array(),
})

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const PaymentMethodObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'paymentMethod?': PaymentMethodSchema,
})

export type PaymentMethodObject = typeof PaymentMethodObjectSchema.infer

export const SalaryAndWageSchema = type({
  'salaryAndWagesID?': type('string.uuid').describe(
    'Xero unique identifier for a salary and wages record',
  ),
  earningsRateID: type('string.uuid').describe('Xero unique identifier for an earnings rate'),
  numberOfUnitsPerWeek: type('number').describe(
    'The Number of Units per week for the corresponding salary and wages',
  ),
  'ratePerUnit?': type('number').describe(
    'The rate of each unit for the corresponding salary and wages',
  ),
  'numberOfUnitsPerDay?': type('number').describe(
    'The Number of Units per day for the corresponding salary and wages',
  ),
  effectiveFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The effective date of the corresponding salary and wages'),
  annualSalary: type('number').describe('The annual salary'),
  status: type("'Active' | 'Pending' | 'History'").describe(
    'The current status of the corresponding salary and wages',
  ),
  paymentType: type("'Salary' | 'Hourly'").describe(
    'The type of the payment of the corresponding salary and wages',
  ),
})

export type SalaryAndWage = typeof SalaryAndWageSchema.infer

export const SalaryAndWagesSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'salaryAndWages?': type(SalaryAndWageSchema).array(),
})

export type SalaryAndWages = typeof SalaryAndWagesSchema.infer

export const SalaryAndWageObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'salaryAndWages?': SalaryAndWageSchema,
})

export type SalaryAndWageObject = typeof SalaryAndWageObjectSchema.infer

export const EarningsLineSchema = type({
  'earningsLineID?': type('string.uuid').describe('Xero identifier for payroll earnings line'),
  'earningsRateID?': type('string.uuid').describe('Xero identifier for payroll earnings rate'),
  'displayName?': type('string').describe('name of earnings rate for display in UI'),
  'ratePerUnit?': type('number').describe('Rate per unit for earnings line'),
  'numberOfUnits?': type('number').describe('Earnings number of units'),
  'fixedAmount?': type('number').describe(
    'Earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
  ),
  'amount?': type('number').describe('The amount of the earnings line.'),
  'isLinkedToTimesheet?': type('boolean').describe(
    'Identifies if the earnings is taken from the timesheet. False for earnings line',
  ),
  'isAverageDailyPayRate?': type('boolean').describe(
    'Identifies if the earnings is using an average daily pay rate',
  ),
})

export type EarningsLine = typeof EarningsLineSchema.infer

export const EarningsLinesSchema = type(EarningsLineSchema).array()

export type EarningsLines = typeof EarningsLinesSchema.infer

export const LeaveEarningsLineSchema = type({
  'earningsRateID?': type('string.uuid').describe(
    'Xero identifier for payroll leave earnings rate',
  ),
  'ratePerUnit?': type('number').describe('Rate per unit for leave earnings line'),
  'numberOfUnits?': type('number').describe('Leave earnings number of units'),
  'fixedAmount?': type('number').describe(
    'Leave earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
  ),
  'amount?': type('number').describe('The amount of the earnings line.'),
  'isLinkedToTimesheet?': type('boolean').describe(
    'Identifies if the leave earnings is taken from the timesheet. False for leave earnings line',
  ),
})

export type LeaveEarningsLine = typeof LeaveEarningsLineSchema.infer

export const LeaveEarningsLinesSchema = type(LeaveEarningsLineSchema).array()

export type LeaveEarningsLines = typeof LeaveEarningsLinesSchema.infer

export const TimesheetEarningsLineSchema = type({
  'earningsRateID?': type('string.uuid').describe(
    'Xero identifier for payroll timesheet earnings rate',
  ),
  'ratePerUnit?': type('number').describe('Rate per unit for timesheet earnings line'),
  'numberOfUnits?': type('number').describe('Timesheet earnings number of units'),
  'fixedAmount?': type('number').describe(
    'Timesheet earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
  ),
  'amount?': type('number').describe('The amount of the timesheet earnings line.'),
  'isLinkedToTimesheet?': type('boolean').describe(
    'Identifies if the timesheet earnings is taken from the timesheet. False for leave earnings line',
  ),
})

export type TimesheetEarningsLine = typeof TimesheetEarningsLineSchema.infer

export const TimesheetEarningsLinesSchema = type(TimesheetEarningsLineSchema).array()

export type TimesheetEarningsLines = typeof TimesheetEarningsLinesSchema.infer

export const DeductionLineSchema = type({
  'deductionTypeID?': type('string.uuid').describe('Xero identifier for payroll deduction'),
  'amount?': type('number').describe('The amount of the deduction line'),
  'subjectToTax?': type('boolean').describe('Identifies if the deduction is subject to tax'),
  'percentage?': type('number').describe('Deduction rate percentage'),
})

export type DeductionLine = typeof DeductionLineSchema.infer

export const DeductionLinesSchema = type(DeductionLineSchema).array()

export type DeductionLines = typeof DeductionLinesSchema.infer

export const ReimbursementLineSchema = type({
  'reimbursementTypeID?': type('string.uuid').describe('Xero identifier for payroll reimbursement'),
  'description?': type('string').describe('Reimbursement line description'),
  'amount?': type('number').describe('Reimbursement amount'),
})

export type ReimbursementLine = typeof ReimbursementLineSchema.infer

export const ReimbursementLinesSchema = type(ReimbursementLineSchema).array()

export type ReimbursementLines = typeof ReimbursementLinesSchema.infer

export const LeaveAccrualLineSchema = type({
  'leaveTypeID?': type('string.uuid').describe('Xero identifier for the Leave type'),
  'numberOfUnits?': type('number').describe('Leave accrual number of units'),
})

export type LeaveAccrualLine = typeof LeaveAccrualLineSchema.infer

export const LeaveAccrualLinesSchema = type(LeaveAccrualLineSchema).array()

export type LeaveAccrualLines = typeof LeaveAccrualLinesSchema.infer

export const BenefitLineSchema = type({
  'benefitTypeID?': type('string.uuid').describe('Xero identifier for payroll benefit type'),
  'displayName?': type('string').describe('Benefit display name'),
  'amount?': type('number').describe('The amount of the benefit line.'),
  'fixedAmount?': type('number').describe('Benefit fixed amount'),
  'percentage?': type('number').describe('Benefit rate percentage'),
})

export type BenefitLine = typeof BenefitLineSchema.infer

export const BenefitLinesSchema = type(BenefitLineSchema).array()

export type BenefitLines = typeof BenefitLinesSchema.infer

export const PaymentLineSchema = type({
  'paymentLineID?': type('string.uuid').describe('Xero identifier for payroll payment line'),
  'amount?': type('number').describe('The amount of the payment line'),
  'accountNumber?': type('string').describe('The account number'),
  'sortCode?': type('string').describe('The account sort code'),
  'accountName?': type('string').describe('The account name'),
})

export type PaymentLine = typeof PaymentLineSchema.infer

export const PaymentLinesSchema = type(PaymentLineSchema).array()

export type PaymentLines = typeof PaymentLinesSchema.infer

export const TaxLineSchema = type({
  'taxLineID?': type('string.uuid').describe('Xero identifier for payroll tax line'),
  'description?': type('string').describe('Tax line description'),
  'isEmployerTax?': type('boolean').describe(
    'Identifies if the amount is paid for by the employee or employer. True if employer pays the tax',
  ),
  'amount?': type('number').describe('The amount of the tax line'),
  'globalTaxTypeID?': type('string').describe('Tax type ID'),
  'manualAdjustment?': type('boolean').describe(
    'Identifies if the tax line is a manual adjustment',
  ),
})

export type TaxLine = typeof TaxLineSchema.infer

export const TaxLinesSchema = type(TaxLineSchema).array()

export type TaxLines = typeof TaxLinesSchema.infer

export const CourtOrderLineSchema = type({
  'courtOrderTypeID?': type('string.uuid').describe('Xero identifier for payroll court order type'),
  'amount?': type('number').describe('Amount'),
})

export type CourtOrderLine = typeof CourtOrderLineSchema.infer

export const CourtOrderLinesSchema = type(CourtOrderLineSchema).array()

export type CourtOrderLines = typeof CourtOrderLinesSchema.infer

export const PayslipSchema = type({
  'paySlipID?': type('string.uuid').describe('The Xero identifier for a Payslip'),
  'employeeID?': type('string.uuid').describe('The Xero identifier for payroll employee'),
  'payRunID?': type('string.uuid').describe('The Xero identifier for the associated payrun'),
  'lastEdited?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date payslip was last updated'),
  'firstName?': type('string').describe('Employee first name'),
  'lastName?': type('string').describe('Employee last name'),
  'totalEarnings?': type('number').describe(
    'Total earnings before any deductions. Same as gross earnings for UK.',
  ),
  'grossEarnings?': type('number').describe(
    'Total earnings before any deductions. Same as total earnings for UK.',
  ),
  'totalPay?': type('number').describe('The employee net pay'),
  'totalEmployerTaxes?': type('number').describe("The employer's tax obligation"),
  'totalEmployeeTaxes?': type('number').describe(
    "The part of an employee's earnings that is deducted for tax purposes",
  ),
  'totalDeductions?': type('number').describe(
    "Total amount subtracted from an employee's earnings to reach total pay",
  ),
  'totalReimbursements?': type('number').describe(
    'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
  ),
  'totalCourtOrders?': type('number').describe(
    "Total amounts required by law to subtract from the employee's earnings",
  ),
  'totalBenefits?': type('number').describe(
    'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
  ),
  'bacsHash?': type('string').describe('BACS Service User Number'),
  'paymentMethod?': type("'Cheque' | 'Electronically' | 'Manual'").describe(
    'The payment method code',
  ),
  'earningsLines?': EarningsLinesSchema,
  'leaveEarningsLines?': LeaveEarningsLinesSchema,
  'timesheetEarningsLines?': TimesheetEarningsLinesSchema,
  'deductionLines?': DeductionLinesSchema,
  'reimbursementLines?': ReimbursementLinesSchema,
  'leaveAccrualLines?': LeaveAccrualLinesSchema,
  'benefitLines?': BenefitLinesSchema,
  'paymentLines?': PaymentLinesSchema,
  'employeeTaxLines?': TaxLinesSchema,
  'employerTaxLines?': TaxLinesSchema,
  'courtOrderLines?': CourtOrderLinesSchema,
})

export type Payslip = typeof PayslipSchema.infer

export const PayRunSchema = type({
  'payRunID?': type('string.uuid').describe('Xero unique identifier for the pay run'),
  'payrollCalendarID?': type('string.uuid').describe(
    'Xero unique identifier for the payroll calendar',
  ),
  'periodStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Period start date of the payroll calendar'),
  'periodEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Period end date of the payroll calendar'),
  'paymentDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Payment date of the pay run'),
  'totalCost?': type('number').describe('Total cost of the pay run'),
  'totalPay?': type('number').describe('Total pay of the pay run'),
  'payRunStatus?': type("'Draft' | 'Posted'").describe('Pay run status'),
  'payRunType?': type("'Scheduled' | 'Unscheduled' | 'EarlierYearUpdate'").describe('Pay run type'),
  'calendarType?': type(
    "'Weekly' | 'Fortnightly' | 'FourWeekly' | 'Monthly' | 'Annual' | 'Quarterly'",
  ).describe('Calendar type of the pay run'),
  'postedDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Posted date time of the pay run'),
  'paySlips?': type(PayslipSchema).array(),
})

export type PayRun = typeof PayRunSchema.infer

export const PayRunsSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'payRuns?': type(PayRunSchema).array(),
})

export type PayRuns = typeof PayRunsSchema.infer

export const PayRunObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'payRun?': PayRunSchema,
})

export type PayRunObject = typeof PayRunObjectSchema.infer

export const PayslipObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'paySlip?': PayslipSchema,
})

export type PayslipObject = typeof PayslipObjectSchema.infer

export const PayslipsSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'paySlips?': type(PayslipSchema).array(),
})

export type Payslips = typeof PayslipsSchema.infer

export const AccountSchema = type({
  'accountID?': type('string.uuid').describe('The Xero identifier for Settings.'),
  'type?': type(
    "'BANK' | 'EMPLOYERSNIC' | 'NICLIABILITY' | 'PAYEECONTRIBUTION' | 'PAYELIABILITY' | 'WAGESPAYABLE' | 'WAGESEXPENSE'",
  ).describe('The assigned AccountType'),
  'code?': type('string').describe('A unique 3 digit number for each Account'),
  'name?': type('string').describe('Name of the Account.'),
})

export type Account = typeof AccountSchema.infer

export const AccountsSchema = type({ 'accounts?': type(AccountSchema).array() })

export type Accounts = typeof AccountsSchema.infer

export const SettingsSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'settings?': AccountsSchema,
})

export type Settings = typeof SettingsSchema.infer

export const BankAccountsSchema = type(BankAccountSchema).array()

export type BankAccounts = typeof BankAccountsSchema.infer

export const TrackingCategorySchema = type({
  'employeeGroupsTrackingCategoryID?': type('string.uuid').describe(
    'The Xero identifier for Employee groups tracking category.',
  ),
  'timesheetTrackingCategoryID?': type('string.uuid').describe(
    'The Xero identifier for Timesheet tracking category.',
  ),
})

export type TrackingCategory = typeof TrackingCategorySchema.infer

export const TrackingCategoriesSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'trackingCategories?': TrackingCategorySchema,
})

export type TrackingCategories = typeof TrackingCategoriesSchema.infer

export const RequiredHeaderParamsSchema = type('string')
export const IdempotencyKeyParamsSchema = type('string')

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
  query: {
    '~standard': type({
      'filter?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeesSchema['~standard'] },
})

export const postEmployeesHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EmployeeSchema['~standard'] },
  response: { '~standard': EmployeeObjectSchema['~standard'] },
})

export const getEmployeesEmployeeIDHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeObjectSchema['~standard'] },
})

export const putEmployeesEmployeeIDHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EmployeeSchema['~standard'] },
  response: { '~standard': EmployeeObjectSchema['~standard'] },
})

export const postEmployeesEmployeeIDEmploymentHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EmploymentSchema['~standard'] },
  response: { '~standard': EmploymentObjectSchema['~standard'] },
})

export const getEmployeesEmployeeIDTaxHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeTaxObjectSchema['~standard'] },
})

export const getEmployeesEmployeeIDUkopeningbalancesHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeOpeningBalancesObjectSchema['~standard'] },
})

export const putEmployeesEmployeeIDUkopeningbalancesHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EmployeeOpeningBalancesSchema['~standard'] },
  response: { '~standard': EmployeeOpeningBalancesObjectSchema['~standard'] },
})

export const postEmployeesEmployeeIDUkopeningbalancesHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EmployeeOpeningBalancesSchema['~standard'] },
  response: { '~standard': EmployeeOpeningBalancesObjectSchema['~standard'] },
})

export const getEmployeesEmployeeIDLeaveHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeLeavesSchema['~standard'] },
})

export const postEmployeesEmployeeIDLeaveHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EmployeeLeaveSchema['~standard'] },
  response: { '~standard': EmployeeLeaveObjectSchema['~standard'] },
})

export const getEmployeesEmployeeIDLeaveLeaveIDHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid', LeaveID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeLeaveObjectSchema['~standard'] },
})

export const putEmployeesEmployeeIDLeaveLeaveIDHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid', LeaveID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EmployeeLeaveSchema['~standard'] },
  response: { '~standard': EmployeeLeaveObjectSchema['~standard'] },
})

export const deleteEmployeesEmployeeIDLeaveLeaveIDHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid', LeaveID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeLeaveObjectSchema['~standard'] },
})

export const getEmployeesEmployeeIDLeaveBalancesHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeLeaveBalancesSchema['~standard'] },
})

export const getEmployeesEmployeeIDStatutoryLeaveBalanceHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'LeaveType?': 'string',
      'AsOfDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeStatutoryLeaveBalanceObjectSchema['~standard'] },
})

export const getEmployeesEmployeeIDLeavePeriodsHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': LeavePeriodsSchema['~standard'] },
})

export const getEmployeesEmployeeIDLeaveTypesHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeLeaveTypesSchema['~standard'] },
})

export const postEmployeesEmployeeIDLeaveTypesHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EmployeeLeaveTypeSchema['~standard'] },
  response: { '~standard': EmployeeLeaveTypeObjectSchema['~standard'] },
})

export const getEmployeesEmployeeIDPaymentMethodsHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PaymentMethodObjectSchema['~standard'] },
})

export const postEmployeesEmployeeIDPaymentMethodsHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': PaymentMethodSchema['~standard'] },
  response: { '~standard': PaymentMethodObjectSchema['~standard'] },
})

export const getEmployeesEmployeeIDPayTemplatesHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeePayTemplateObjectSchema['~standard'] },
})

export const postEmployeesEmployeeIDPayTemplatesEarningsHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EarningsTemplateSchema['~standard'] },
  response: { '~standard': EarningsTemplateObjectSchema['~standard'] },
})

export const putEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDHandler = defineHandler({
  param: {
    '~standard': type({ EmployeeID: 'string.uuid', PayTemplateEarningID: 'string.uuid' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EarningsTemplateSchema['~standard'] },
  response: { '~standard': EarningsTemplateObjectSchema['~standard'] },
})

export const deleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployeeID: 'string.uuid', PayTemplateEarningID: 'string.uuid' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  })

export const postEmployeesEmployeeIDPaytemplateearningsHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EarningsTemplatesSchema['~standard'] },
  response: { '~standard': EmployeePayTemplatesSchema['~standard'] },
})

export const getEmployeesEmployeeIDSalaryAndWagesHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': SalaryAndWagesSchema['~standard'] },
})

export const postEmployeesEmployeeIDSalaryAndWagesHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': SalaryAndWageSchema['~standard'] },
  response: { '~standard': SalaryAndWageObjectSchema['~standard'] },
})

export const getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler = defineHandler({
  param: {
    '~standard': type({ EmployeeID: 'string.uuid', SalaryAndWagesID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': SalaryAndWagesSchema['~standard'] },
})

export const putEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler = defineHandler({
  param: {
    '~standard': type({ EmployeeID: 'string.uuid', SalaryAndWagesID: 'string.uuid' })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': SalaryAndWageSchema['~standard'] },
  response: { '~standard': SalaryAndWageObjectSchema['~standard'] },
})

export const deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDHandler = defineHandler({
  param: {
    '~standard': type({ EmployeeID: 'string.uuid', SalaryAndWagesID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
})

export const getStatutoryLeavesSummaryEmployeeIDHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'activeOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeStatutoryLeavesSummariesSchema['~standard'] },
})

export const postStatutoryLeavesSickHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EmployeeStatutorySickLeaveSchema['~standard'] },
  response: { '~standard': EmployeeStatutorySickLeaveObjectSchema['~standard'] },
})

export const getStatutoryLeavesSickStatutorySickLeaveIDHandler = defineHandler({
  param: { '~standard': type({ StatutorySickLeaveID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeStatutorySickLeaveObjectSchema['~standard'] },
})

export const getBenefitsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': BenefitsSchema['~standard'] },
})

export const postBenefitsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': BenefitSchema['~standard'] },
  response: { '~standard': BenefitObjectSchema['~standard'] },
})

export const getBenefitsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': BenefitObjectSchema['~standard'] },
})

export const getDeductionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': DeductionsSchema['~standard'] },
})

export const postDeductionsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': DeductionSchema['~standard'] },
  response: { '~standard': DeductionObjectSchema['~standard'] },
})

export const getDeductionsDeductionIdHandler = defineHandler({
  param: { '~standard': type({ deductionId: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': DeductionObjectSchema['~standard'] },
})

export const getEarningsOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EarningsOrdersSchema['~standard'] },
})

export const getEarningsOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EarningsOrderObjectSchema['~standard'] },
})

export const getEarningsRatesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EarningsRatesSchema['~standard'] },
})

export const postEarningsRatesHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EarningsRateSchema['~standard'] },
  response: { '~standard': EarningsRateObjectSchema['~standard'] },
})

export const getEarningsRatesEarningsRateIDHandler = defineHandler({
  param: { '~standard': type({ EarningsRateID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EarningsRateObjectSchema['~standard'] },
})

export const getLeaveTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ActiveOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': LeaveTypesSchema['~standard'] },
})

export const postLeaveTypesHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': LeaveTypeSchema['~standard'] },
  response: { '~standard': LeaveTypeObjectSchema['~standard'] },
})

export const getLeaveTypesLeaveTypeIDHandler = defineHandler({
  param: { '~standard': type({ LeaveTypeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': LeaveTypeObjectSchema['~standard'] },
})

export const getReimbursementsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReimbursementsSchema['~standard'] },
})

export const postReimbursementsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': ReimbursementSchema['~standard'] },
  response: { '~standard': ReimbursementObjectSchema['~standard'] },
})

export const getReimbursementsReimbursementIDHandler = defineHandler({
  param: { '~standard': type({ ReimbursementID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': ReimbursementObjectSchema['~standard'] },
})

export const getTimesheetsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': 'string',
      'status?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TimesheetsSchema['~standard'] },
})

export const postTimesheetsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TimesheetSchema['~standard'] },
  response: { '~standard': TimesheetObjectSchema['~standard'] },
})

export const getTimesheetsTimesheetIDHandler = defineHandler({
  param: { '~standard': type({ TimesheetID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TimesheetObjectSchema['~standard'] },
})

export const deleteTimesheetsTimesheetIDHandler = defineHandler({
  param: { '~standard': type({ TimesheetID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TimesheetLineSchema['~standard'] },
})

export const postTimesheetsTimesheetIDLinesHandler = defineHandler({
  param: { '~standard': type({ TimesheetID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TimesheetLineSchema['~standard'] },
  response: { '~standard': TimesheetLineObjectSchema['~standard'] },
})

export const postTimesheetsTimesheetIDApproveHandler = defineHandler({
  param: { '~standard': type({ TimesheetID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': TimesheetObjectSchema['~standard'] },
})

export const postTimesheetsTimesheetIDRevertToDraftHandler = defineHandler({
  param: { '~standard': type({ TimesheetID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  response: { '~standard': TimesheetObjectSchema['~standard'] },
})

export const putTimesheetsTimesheetIDLinesTimesheetLineIDHandler = defineHandler({
  param: {
    '~standard': type({ TimesheetID: 'string.uuid', TimesheetLineID: 'string.uuid' })['~standard'],
  },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': TimesheetLineSchema['~standard'] },
  response: { '~standard': TimesheetLineObjectSchema['~standard'] },
})

export const deleteTimesheetsTimesheetIDLinesTimesheetLineIDHandler = defineHandler({
  param: {
    '~standard': type({ TimesheetID: 'string.uuid', TimesheetLineID: 'string.uuid' })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TimesheetLineSchema['~standard'] },
})

export const getPayRunCalendarsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PayRunCalendarsSchema['~standard'] },
})

export const postPayRunCalendarsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': PayRunCalendarSchema['~standard'] },
  response: { '~standard': PayRunCalendarObjectSchema['~standard'] },
})

export const getPayRunCalendarsPayRunCalendarIDHandler = defineHandler({
  param: { '~standard': type({ PayRunCalendarID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PayRunCalendarObjectSchema['~standard'] },
})

export const getPayRunsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': "'Draft' | 'Posted'",
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PayRunsSchema['~standard'] },
})

export const getPayRunsPayRunIDHandler = defineHandler({
  param: { '~standard': type({ PayRunID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PayRunObjectSchema['~standard'] },
})

export const getPayslipsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      PayRunID: 'string.uuid',
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PayslipsSchema['~standard'] },
})

export const getPayslipsPayslipIDHandler = defineHandler({
  param: { '~standard': type({ PayslipID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PayslipObjectSchema['~standard'] },
})

export const getSettingsHandler = defineHandler({
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': SettingsSchema['~standard'] },
})

export const getSettingsTrackingCategoriesHandler = defineHandler({
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TrackingCategoriesSchema['~standard'] },
})
