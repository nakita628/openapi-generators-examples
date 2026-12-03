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
  'suburb?': type('string').describe('Suburb for employee home address'),
  postCode: type('string').describe('PostCode for employee home address'),
  'countryName?': type('string').describe('Country of HomeAddress'),
})

export type Address = typeof AddressSchema.infer

export const EmployeeSchema = type({
  'employeeID?': type('string.uuid').describe('Xero unique identifier for the employee'),
  'title?': type('string').describe('Title of the employee'),
  firstName: type('string').describe('First name of employee'),
  lastName: type('string').describe('Last name of employee'),
  dateOfBirth: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of birth of the employee (YYYY-MM-DD)'),
  address: AddressSchema,
  'email?': type('string').describe('The email address for the employee'),
  'gender?': type("'M' | 'F'").describe('The employee’s gender'),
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
  'jobTitle?': type('string').describe("Employee's job title"),
  'engagementType?': type('string').describe('Engagement type of the employee'),
  'fixedTermEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date for an employee with a fixed-term engagement type'),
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
  'payRunCalendarID?': type('string.uuid').describe(
    'Xero unique identifier for the payrun calendar for the employee (Deprecated in version 1.1.6)',
  ),
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Start date of the employment (YYYY-MM-DD)'),
  engagementType: type('string').describe('Engagement type of the employee'),
  'fixedTermEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date for an employee with a fixed-term engagement type'),
})

export type Employment = typeof EmploymentSchema.infer

export const EmploymentObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'employment?': EmploymentSchema,
})

export type EmploymentObject = typeof EmploymentObjectSchema.infer

export const TaxCodeSchema = type
  .enumerated(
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
  )
  .describe('Tax codes used for employee tax')

export type TaxCode = typeof TaxCodeSchema.infer

export const EmployeeTaxSchema = type({
  'irdNumber?': type('string').describe('The IRD Number.'),
  'taxCode?': TaxCodeSchema,
  'specialTaxRatePercentage?': type('number').describe('Special tax rate percentage.'),
  'hasSpecialStudentLoanRate?': type('boolean').describe(
    'Does the employee have a special student loan rate?',
  ),
  'specialStudentLoanRatePercentage?': type('number').describe(
    'The employee student loan rate percentage.',
  ),
  'isEligibleForKiwiSaver?': type('boolean').describe(
    'The employee eligibility for KiwiSaver. Deprecated, replaced by kiwiSaverStatus. Omit this field from POST requests.',
  ),
  'esctRatePercentage?': type('number').describe('Employer superannuation contribution tax rate.'),
  'kiwiSaverContributions?': type(
    "'MakeContributions' | 'OptOut' | 'OnAContributionsHoliday' | 'OnASavingsSuspension' | 'NotCurrentlyAKiwiSaverMember'",
  ).describe(
    "Contribution Option which can be 'MakeContributions' 'OptOut', 'OnAContributionsHoliday', 'OnASavingsSuspension', 'NotCurrentlyAKiwiSaverMember' for employees without a KiwiSaver membership",
  ),
  'kiwiSaverStatus?': type(
    "'ActiveKiwiSaverMember' | 'AutomaticallyEnrolledIntoKiwiSaver' | 'EmployedForLessThan28Days' | 'NotRequiredToBeAutomaticallyEnrolled' | 'OptedIntoKiwiSaver' | 'NotEligibleForKiwiSaver'",
  ).describe(
    'KiwiSaver eligibility. Required in POST requests for all tax codes except WT and NSW.',
  ),
  'kiwiSaverEmployeeContributionRatePercentage?': type('number').describe(
    'Employee Contribution percentage.',
  ),
  'kiwiSaverEmployerContributionRatePercentage?': type('number').describe(
    'Employer Contribution percentage.',
  ),
  'kiwiSaverEmployerSalarySacrificeContributionRatePercentage?': type('number').describe(
    'Employer Contribution through Salary Sacrifice percentage.',
  ),
  'kiwiSaverOptOutDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Opt Out Date.'),
  'kiwiSaverContributionHolidayEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Contribution holiday expiry date or end date.'),
  'hasStudentLoanBalance?': type('boolean').describe(
    'Does the employee have a remaining student loan balance? Set a remaining balance if you have received a letter from IR.',
  ),
  'studentLoanBalance?': type('number').describe(
    "The employee's student loan balance shown on the letter from IR.",
  ),
  'studentLoanAsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of the letter from IR.'),
  'registeredForGST?': type('boolean').describe(
    'Is the employee registered for GST? Required in POST requests when taxCode is WT.',
  ),
})

export type EmployeeTax = typeof EmployeeTaxSchema.infer

export const EmployeeTaxObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'employeeTax?': EmployeeTaxSchema,
})

export type EmployeeTaxObject = typeof EmployeeTaxObjectSchema.infer

export const EmployeeOpeningBalanceSchema = type({
  'periodEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The opening balance period end date.'),
  'daysPaid?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The paid number of days.',
  ),
  'unpaidWeeks?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of unpaid weeks.',
  ),
  'grossEarnings?': type('number').describe('The gross earnings during the period.'),
})

export type EmployeeOpeningBalance = typeof EmployeeOpeningBalanceSchema.infer

export const EmployeeOpeningBalancesObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'openingBalances?': type(EmployeeOpeningBalanceSchema).array(),
})

export type EmployeeOpeningBalancesObject = typeof EmployeeOpeningBalancesObjectSchema.infer

export const EmployeeOpeningBalancesSchema = type(EmployeeOpeningBalanceSchema).array()

export type EmployeeOpeningBalances = typeof EmployeeOpeningBalancesSchema.infer

export const LeavePeriodSchema = type({
  'periodStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The Pay Period Start Date (YYYY-MM-DD)'),
  'periodEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The Pay Period End Date (YYYY-MM-DD)'),
  'numberOfUnits?': type('number').describe('The Number of Units for the leave'),
  'numberOfUnitsTaken?': type('number').describe('The number of units taken for the leave'),
  'typeOfUnits?': type('string').describe('The type of units paid for the leave'),
  'typeOfUnitsTaken?': type('string').describe('The type of units taken for the leave'),
  'periodStatus?': type("'Approved' | 'Completed' | 'Estimated'").describe('Status of leave'),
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
  'leaveType?': type("'Sick' | 'Adoption' | 'Maternity' | 'Paternity' | 'Sharedparental'").describe(
    'The type of statutory leave',
  ),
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
  'type?': type("'Sick' | 'Adoption' | 'Maternity' | 'Paternity' | 'Sharedparental'").describe(
    'The category of statutory leave',
  ),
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
  'leaveTypeID?': type('string.uuid').describe('The Xero identifier for leave type'),
  'scheduleOfAccrual?': type(
    "'AnnuallyAfter6Months' | 'OnAnniversaryDate' | 'PercentageOfGrossEarnings' | 'NoAccruals'",
  ).describe('The schedule of accrual'),
  'unitsAccruedAnnually?': type('number').describe(
    'The number of units accrued for the leave annually. This is 0 when the ScheduleOfAccrual chosen is "NoAccruals"',
  ),
  'typeOfUnitsToAccrue?': type('string').describe(
    'The type of units accrued for the leave annually',
  ),
  'maximumToAccrue?': type('number').describe(
    'The maximum number of units that can be accrued for the leave',
  ),
  'openingBalance?': type('number').describe(
    'The initial number of units assigned when the leave was added to the employee',
  ),
  'openingBalanceTypeOfUnits?': type('string').describe(
    'The type of units for the opening balance',
  ),
  'rateAccruedHourly?': type('number').describe('not supported in Payroll NZ'),
  'percentageOfGrossEarnings?': type('number').describe(
    'Specific for scheduleOfAccrual having percentage of gross earnings. Identifies how much percentage of gross earnings is accrued per pay period.',
  ),
  'includeHolidayPayEveryPay?': type('boolean').describe(
    'Specific to Holiday pay. Flag determining if pay for leave type is added on each pay run.',
  ),
  'showAnnualLeaveInAdvance?': type('boolean').describe(
    'Specific to Annual Leave. Flag to include leave available to take in advance in the balance in the payslip',
  ),
  'annualLeaveTotalAmountPaid?': type('number').describe(
    'Specific to Annual Leave. Annual leave balance in dollars',
  ),
  'scheduleOfAccrualDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date when an employee becomes entitled to their accrual.'),
})

export type EmployeeLeaveType = typeof EmployeeLeaveTypeSchema.infer

export const EmployeeLeaveTypesSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'leaveTypes?': type(EmployeeLeaveTypeSchema).array(),
})

export type EmployeeLeaveTypes = typeof EmployeeLeaveTypesSchema.infer

export const EmployeeLeaveSetupSchema = type({
  'includeHolidayPay?': type('boolean').describe(
    'Identifier if holiday pay will be included in each payslip',
  ),
  'holidayPayOpeningBalance?': type('number').describe(
    'Initial holiday pay balance. A percentage — usually 8% — of gross earnings since their last work anniversary.',
  ),
  'annualLeaveOpeningBalance?': type('number').describe(
    'Initial annual leave balance. The balance at their last anniversary, less any leave taken since then and excluding accrued annual leave.',
  ),
  'negativeAnnualLeaveBalancePaidAmount?': type('number').describe(
    'The dollar value of annual leave opening balance if negative.',
  ),
  'SickLeaveToAccrueAnnually?': type('number').describe(
    'Number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
  ),
  'SickLeaveMaximumToAccrue?': type('number').describe(
    'Maximum number of units accrued annually for sick leave. The type of units is determined by the property "TypeOfUnitsToAccrue" on the "Sick Leave" leave type',
  ),
  'sickLeaveOpeningBalance?': type('number').describe(
    "Initial sick leave balance. This will be positive unless they've taken sick leave in advance",
  ),
  'SickLeaveScheduleOfAccrual?': type('string').describe(
    'Set Schedule of Accrual Type for Sick Leave',
  ),
  'SickLeaveAnniversaryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'If Sick Leave Schedule of Accrual is "OnAnniversaryDate", this is the date when entitled to Sick Leave. When null the Employee\'s start date is used as the anniversary date',
  ),
  'AnnualLeaveAnniversaryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The first date the employee will accrue Annual Leave. When null the Employee's start date is used as the anniversary date",
  ),
})

export type EmployeeLeaveSetup = typeof EmployeeLeaveSetupSchema.infer

export const EmployeeLeaveSetupObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'leaveSetup?': EmployeeLeaveSetupSchema,
})

export type EmployeeLeaveSetupObject = typeof EmployeeLeaveSetupObjectSchema.infer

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
  'payTemplate?': EmployeePayTemplateSchema,
})

export type EmployeePayTemplates = typeof EmployeePayTemplatesSchema.infer

export const EmployeeEarningsTemplatesSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'earningTemplates?': type(EarningsTemplateSchema).array(),
})

export type EmployeeEarningsTemplates = typeof EmployeeEarningsTemplatesSchema.infer

export const EarningsTemplateObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'earningTemplate?': EarningsTemplateSchema,
})

export type EarningsTemplateObject = typeof EarningsTemplateObjectSchema.infer

export const BenefitSchema = type({
  'id?': type('string.uuid').describe('The Xero identifier for superannuation'),
  name: type('string').describe('Name of the superannuations'),
  category: type("'KiwiSaver' | 'ComplyingFund' | 'Other'").describe(
    'Superannuations Category type',
  ),
  liabilityAccountId: type('string.uuid').describe('Xero identifier for Liability Account'),
  expenseAccountId: type('string.uuid').describe('Xero identifier for Expense Account'),
  'calculationTypeNZ?': type("'FixedAmount' | 'PercentageOfTaxableEarnings'").describe(
    'Calculation Type of the superannuation either FixedAmount or PercentageOfTaxableEarnings',
  ),
  'standardAmount?': type('number').describe('Standard amount of the superannuation'),
  'percentage?': type('number').describe('Percentage of Taxable Earnings of the superannuation'),
  'companyMax?': type('number').describe('Company Maximum amount of the superannuation'),
  'currentRecord?': type('boolean').describe('Identifier of a record is active or not.'),
})

export type Benefit = typeof BenefitSchema.infer

export const SuperannuationsSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'benefits?': type(BenefitSchema).array(),
})

export type Superannuations = typeof SuperannuationsSchema.infer

export const SuperannuationObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'benefit?': BenefitSchema,
})

export type SuperannuationObject = typeof SuperannuationObjectSchema.infer

export const DeductionSchema = type({
  'deductionId?': type('string.uuid').describe('The Xero identifier for Deduction'),
  deductionName: type('string').describe('Name of the deduction'),
  deductionCategory: type(
    "'PayrollGiving' | 'KiwiSaverVoluntaryContributions' | 'Superannuation' | 'NzOther'",
  ).describe('Deduction Category type'),
  liabilityAccountId: type('string.uuid').describe('Xero identifier for Liability Account'),
  'currentRecord?': type('boolean').describe('Identifier of a record is active or not.'),
  'standardAmount?': type('number').describe('Standard amount of the deduction.'),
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
  "'PriorityOrder' | 'NonPriorityOrder' | 'TableBased' | 'ChildSupport' | 'CourtFines' | 'InlandRevenueArrears' | 'MsdRepayments' | 'StudentLoan' | 'AdditionalStudentLoan' | 'VoluntaryStudentLoan' | 'KiwiSaver'",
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

export const StatutoryDeductionsSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'statutoryDeductions?': type(StatutoryDeductionSchema).array(),
})

export type StatutoryDeductions = typeof StatutoryDeductionsSchema.infer

export const StatutoryDeductionObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'statutoryDeduction?': StatutoryDeductionSchema,
})

export type StatutoryDeductionObject = typeof StatutoryDeductionObjectSchema.infer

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
  earningsType: type(
    "'Allowance' | 'Backpay' | 'Bonus' | 'Commission' | 'DiscretionaryPayments' | 'HolidayPay' | 'LumpSum' | 'OtherEarnings' | 'OtherGrossEarnings' | 'OvertimeEarnings' | 'RegularEarnings' | 'SalarySacrificeForKiwiSaver' | 'Tips(Direct)' | 'Tips(Non-Direct)' | 'WithholdingIncome'",
  ).describe('Indicates how an employee will be paid when taking this type of earning'),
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
  'typeOfUnits?': type('string').describe('The type of units to be paid for the leave type'),
  'typeOfUnitsToAccrue?': type('string').describe(
    'The type of units to be accrued for the leave type',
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
  'reimbursementCategory?': type("'GST' | 'NoGST' | 'GSTInclusive'").describe(
    'See Reimbursement Categories',
  ),
  'calculationType?': type("'Unknown' | 'FixedAmount' | 'RatePerUnit'").describe(
    'See Calculation Types',
  ),
  'standardAmount?': type('string').describe(
    'Optional Fixed Rate Amount. Applicable when calculation type is Fixed Amount',
  ),
  'standardTypeOfUnits?': type("'Hours' | 'km'").describe(
    'Optional Type Of Units. Applicable when calculation type is Rate Per Unit',
  ),
  'standardRatePerUnit?': type('number').describe(
    'Optional Rate Per Unit. Applicable when calculation type is Rate Per Unit',
  ),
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
  'status?': type("'Draft' | 'Approved' | 'Completed' | 'Requested'").describe(
    'Status of the timesheet',
  ),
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

export const CalendarTypeSchema = type(
  "'Weekly' | 'Fortnightly' | 'FourWeekly' | 'Monthly' | 'Annual' | 'Quarterly' | 'TwiceMonthly'",
).describe('Calendar type of the pay run')

export type CalendarType = typeof CalendarTypeSchema.infer

export const PayRunCalendarSchema = type({
  'payrollCalendarID?': type('string.uuid').describe(
    'Xero unique identifier for the payroll calendar',
  ),
  name: type('string').describe('Name of the calendar'),
  calendarType: CalendarTypeSchema,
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
  'particulars?': type('string').describe('Particulars that appear on the statement.'),
  'code?': type('string').describe('Code of a transaction that appear on the statement.'),
  'dollarAmount?': type('number').describe('Dollar amount of a transaction.'),
  'reference?': type('string').describe(
    'Statement Text/reference for a transaction that appear on the statement.',
  ),
  'calculationType?': type("'FixedAmount' | 'Balance'").describe(
    "Calculation type for the transaction can be 'Fixed Amount' or 'Balance'",
  ),
})

export type BankAccount = typeof BankAccountSchema.infer

export const PaymentMethodSchema = type({
  'paymentMethod?': type("'Cheque' | 'Electronically' | 'Manual'").describe(
    'The payment method code',
  ),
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
  numberOfUnitsPerDay: type('number').describe(
    'The Number of Units per day for the corresponding salary and wages',
  ),
  'daysPerWeek?': type('number').describe('The days per week for the salary.'),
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
  'workPatternType?': type("'DaysAndHours' | 'RegularWeek'").describe(
    'The type of the Working Pattern of the corresponding salary and wages',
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
  'isSystemGenerated?': type('boolean').describe(
    'Flag to identify whether the earnings line is system generated or not.',
  ),
})

export type EarningsLine = typeof EarningsLineSchema.infer

export const EarningsLinesSchema = type(EarningsLineSchema).array()

export type EarningsLines = typeof EarningsLinesSchema.infer

export const LeaveEarningsLineSchema = type({
  'earningsLineID?': type('string.uuid').describe('Xero identifier for payroll earnings line'),
  'earningsRateID?': type('string.uuid').describe(
    'Xero identifier for payroll leave earnings rate',
  ),
  'displayName?': type('string').describe('name of earnings rate for display in UI'),
  'ratePerUnit?': type('number').describe('Rate per unit for leave earnings line'),
  'numberOfUnits?': type('number').describe('Leave earnings number of units'),
  'fixedAmount?': type('number').describe(
    'Leave earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
  ),
  'amount?': type('number').describe('The amount of the earnings line.'),
  'isLinkedToTimesheet?': type('boolean').describe(
    'Identifies if the leave earnings is taken from the timesheet. False for leave earnings line',
  ),
  'isAverageDailyPayRate?': type('boolean').describe(
    'Identifies if the earnings is using an average daily pay rate',
  ),
  'isSystemGenerated?': type('boolean').describe(
    'Flag to identify whether the earnings line is system generated or not.',
  ),
})

export type LeaveEarningsLine = typeof LeaveEarningsLineSchema.infer

export const LeaveEarningsLinesSchema = type(LeaveEarningsLineSchema).array()

export type LeaveEarningsLines = typeof LeaveEarningsLinesSchema.infer

export const TimesheetEarningsLineSchema = type({
  'earningsLineID?': type('string.uuid').describe('Xero identifier for payroll earnings line'),
  'earningsRateID?': type('string.uuid').describe(
    'Xero identifier for payroll leave earnings rate',
  ),
  'displayName?': type('string').describe('name of earnings rate for display in UI'),
  'ratePerUnit?': type('number').describe('Rate per unit for leave earnings line'),
  'numberOfUnits?': type('number').describe('Leave earnings number of units'),
  'fixedAmount?': type('number').describe(
    'Leave earnings fixed amount. Only applicable if the EarningsRate RateType is Fixed',
  ),
  'amount?': type('number').describe('The amount of the earnings line.'),
  'isLinkedToTimesheet?': type('boolean').describe(
    'Identifies if the leave earnings is taken from the timesheet. False for leave earnings line',
  ),
  'isAverageDailyPayRate?': type('boolean').describe(
    'Identifies if the earnings is using an average daily pay rate',
  ),
  'isSystemGenerated?': type('boolean').describe(
    'Flag to identify whether the earnings line is system generated or not.',
  ),
})

export type TimesheetEarningsLine = typeof TimesheetEarningsLineSchema.infer

export const TimesheetEarningsLinesSchema = type(TimesheetEarningsLineSchema).array()

export type TimesheetEarningsLines = typeof TimesheetEarningsLinesSchema.infer

export const DeductionLineSchema = type({
  'deductionTypeID?': type('string.uuid').describe('Xero identifier for payroll deduction'),
  'displayName?': type('string').describe('name of earnings rate for display in UI'),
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
  'ratePerUnit?': type('number').describe('Rate per unit for leave earnings line'),
  'numberOfUnits?': type('number').describe('Leave earnings number of units'),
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

export const SuperannuationLineSchema = type({
  'superannuationTypeID?': type('string.uuid').describe(
    'Xero identifier for payroll superannuation type',
  ),
  'displayName?': type('string').describe('Benefit display name'),
  'amount?': type('number').describe('The amount of the superannuation line'),
  'fixedAmount?': type('number').describe('Superannuation fixed amount'),
  'percentage?': type('number').describe('Superannuation rate percentage'),
  'manualAdjustment?': type('boolean').describe('manual adjustment made'),
})

export type SuperannuationLine = typeof SuperannuationLineSchema.infer

export const SuperannuationLinesSchema = type(SuperannuationLineSchema).array()

export type SuperannuationLines = typeof SuperannuationLinesSchema.infer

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
  'amount?': type('number').describe('The amount of the tax line'),
  'globalTaxTypeID?': type('string').describe('Tax type ID'),
  'manualAdjustment?': type('boolean').describe(
    'Identifies if the tax line is a manual adjustment',
  ),
})

export type TaxLine = typeof TaxLineSchema.infer

export const TaxLinesSchema = type(TaxLineSchema).array()

export type TaxLines = typeof TaxLinesSchema.infer

export const StatutoryDeductionLineSchema = type({
  'statutoryDeductionTypeID?': type('string.uuid').describe(
    'Xero identifier for payroll statutory deduction type',
  ),
  'amount?': type('number').describe('The amount of the statutory deduction line'),
  'fixedAmount?': type('number').describe('Fixed Amount'),
  'manualAdjustment?': type('boolean').describe(
    'Identifies if the tax line is a manual adjustment',
  ),
})

export type StatutoryDeductionLine = typeof StatutoryDeductionLineSchema.infer

export const StatutoryDeductionLinesSchema = type(StatutoryDeductionLineSchema).array()

export type StatutoryDeductionLines = typeof StatutoryDeductionLinesSchema.infer

export const TaxSettingsSchema = type({
  'periodUnits?': type('number').describe('The number of units for the period type'),
  'periodType?': type("'weeks' | 'months'").describe('The type of period ("weeks" or "months")'),
  'taxCode?': TaxCodeSchema,
  'specialTaxRate?': type('string').describe('Tax rate for STC and WT'),
  'lumpSumTaxCode?': type('string').describe('Tax code for a lump sum amount'),
  'lumpSumAmount?': type('string').describe('The total of the lump sum amount'),
})

export type TaxSettings = typeof TaxSettingsSchema.infer

export const GrossEarningsHistorySchema = type({
  'daysPaid?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of days the employee worked in the pay period (0 - 365)',
  ),
  'unpaidWeeks?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Number of full weeks the employee didn't work in the pay period (0 - 52)",
  ),
})

export type GrossEarningsHistory = typeof GrossEarningsHistorySchema.infer

export const PaySlipSchema = type({
  'paySlipID?': type('string.uuid').describe('The Xero identifier for a PaySlip'),
  'employeeID?': type('string.uuid').describe('The Xero identifier for payroll employee'),
  'payRunID?': type('string.uuid').describe('The Xero identifier for the associated payrun'),
  'lastEdited?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date payslip was last updated'),
  'firstName?': type('string').describe('Employee first name'),
  'lastName?': type('string').describe('Employee last name'),
  'totalEarnings?': type('number').describe(
    'Total earnings before any deductions. Same as gross earnings for NZ.',
  ),
  'grossEarnings?': type('number').describe(
    'Total earnings before any deductions. Same as total earnings for NZ.',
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
  'totalStatutoryDeductions?': type('number').describe(
    "Total amounts required by law to subtract from the employee's earnings",
  ),
  'totalSuperannuation?': type('number').describe(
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
  'superannuationLines?': SuperannuationLinesSchema,
  'paymentLines?': PaymentLinesSchema,
  'employeeTaxLines?': TaxLinesSchema,
  'employerTaxLines?': TaxLinesSchema,
  'statutoryDeductionLines?': StatutoryDeductionLinesSchema,
  'taxSettings?': TaxSettingsSchema,
  'grossEarningsHistory?': GrossEarningsHistorySchema,
})

export type PaySlip = typeof PaySlipSchema.infer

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
  'calendarType?': CalendarTypeSchema,
  'postedDateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Posted date time of the pay run'),
  'paySlips?': type(PaySlipSchema).array(),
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

export const PaySlipObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'paySlip?': PaySlipSchema,
})

export type PaySlipObject = typeof PaySlipObjectSchema.infer

export const PaySlipsSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'paySlips?': type(PaySlipSchema).array(),
})

export type PaySlips = typeof PaySlipsSchema.infer

export const AccountSchema = type({
  'accountID?': type('string.uuid').describe('The Xero identifier for Settings.'),
  'type?': type("'PAYELIABILITY' | 'WAGESPAYABLE' | 'WAGESEXPENSE' | 'BANK'").describe(
    'The assigned AccountType',
  ),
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

export const WorkingWeekSchema = type({
  monday: type('number').describe('The number of hours worked on a Monday'),
  tuesday: type('number').describe('The number of hours worked on a Tuesday'),
  wednesday: type('number').describe('The number of hours worked on a Wednesday'),
  thursday: type('number').describe('The number of hours worked on a Thursday'),
  friday: type('number').describe('The number of hours worked on a Friday'),
  saturday: type('number').describe('The number of hours worked on a Saturday'),
  sunday: type('number').describe('The number of hours worked on a Sunday'),
})

export type WorkingWeek = typeof WorkingWeekSchema.infer

export const WorkingWeeksSchema = type(WorkingWeekSchema).array()

export type WorkingWeeks = typeof WorkingWeeksSchema.infer

export const EmployeeWorkingPatternSchema = type({
  payeeWorkingPatternID: type('string.uuid').describe(
    'The Xero identifier for for Employee working pattern',
  ),
  effectiveFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The effective date of the corresponding salary and wages'),
})

export type EmployeeWorkingPattern = typeof EmployeeWorkingPatternSchema.infer

export const EmployeeWorkingPatternsSchema = type(EmployeeWorkingPatternSchema).array()

export type EmployeeWorkingPatterns = typeof EmployeeWorkingPatternsSchema.infer

export const EmployeeWorkingPatternsObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'payeeWorkingPatterns?': EmployeeWorkingPatternsSchema,
})

export type EmployeeWorkingPatternsObject = typeof EmployeeWorkingPatternsObjectSchema.infer

export const EmployeeWorkingPatternWithWorkingWeeksSchema = type({
  payeeWorkingPatternID: type('string.uuid').describe(
    'The Xero identifier for for Employee working pattern',
  ),
  effectiveFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The effective date of the corresponding salary and wages'),
  'workingWeeks?': WorkingWeeksSchema,
})

export type EmployeeWorkingPatternWithWorkingWeeks =
  typeof EmployeeWorkingPatternWithWorkingWeeksSchema.infer

export const EmployeeWorkingPatternWithWorkingWeeksRequestSchema = type({
  effectiveFrom: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The effective date of the corresponding salary and wages'),
  workingWeeks: WorkingWeeksSchema,
})

export type EmployeeWorkingPatternWithWorkingWeeksRequest =
  typeof EmployeeWorkingPatternWithWorkingWeeksRequestSchema.infer

export const EmployeeWorkingPatternWithWorkingWeeksObjectSchema = type({
  'pagination?': PaginationSchema,
  'problem?': ProblemSchema,
  'payeeWorkingPattern?': EmployeeWorkingPatternWithWorkingWeeksSchema,
})

export type EmployeeWorkingPatternWithWorkingWeeksObject =
  typeof EmployeeWorkingPatternWithWorkingWeeksObjectSchema.infer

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

export const postEmployeesEmployeeIDTaxHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EmployeeTaxSchema['~standard'] },
  response: { '~standard': EmployeeTaxObjectSchema['~standard'] },
})

export const getEmployeesEmployeeIDOpeningBalancesHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeOpeningBalancesObjectSchema['~standard'] },
})

export const postEmployeesEmployeeIDOpeningBalancesHandler = defineHandler({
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

export const postEmployeesEmployeeIDLeaveSetupHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EmployeeLeaveSetupSchema['~standard'] },
  response: { '~standard': EmployeeLeaveSetupObjectSchema['~standard'] },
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
  response: { '~standard': EmployeePayTemplatesSchema['~standard'] },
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
    response: { '~standard': EarningsTemplateObjectSchema['~standard'] },
  })

export const postEmployeesEmployeeIDPayTemplateEarningsHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EarningsTemplatesSchema['~standard'] },
  response: { '~standard': EmployeeEarningsTemplatesSchema['~standard'] },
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
  response: { '~standard': SalaryAndWageObjectSchema['~standard'] },
})

export const getEmployeesEmployeeIDWorkingPatternsHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeWorkingPatternsObjectSchema['~standard'] },
})

export const postEmployeesEmployeeIDWorkingPatternsHandler = defineHandler({
  param: { '~standard': type({ EmployeeID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': EmployeeWorkingPatternWithWorkingWeeksRequestSchema['~standard'] },
  response: { '~standard': EmployeeWorkingPatternWithWorkingWeeksObjectSchema['~standard'] },
})

export const getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDHandler = defineHandler({
  param: {
    '~standard': type({ EmployeeID: 'string.uuid', EmployeeWorkingPatternID: 'string.uuid' })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': EmployeeWorkingPatternWithWorkingWeeksObjectSchema['~standard'] },
})

export const deleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDHandler =
  defineHandler({
    param: {
      '~standard': type({ EmployeeID: 'string.uuid', EmployeeWorkingPatternID: 'string.uuid' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
    response: { '~standard': EmployeeLeaveObjectSchema['~standard'] },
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

export const getStatutoryDeductionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': StatutoryDeductionsSchema['~standard'] },
})

export const getStatutoryDeductionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': StatutoryDeductionObjectSchema['~standard'] },
})

export const getSuperannuationsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': SuperannuationsSchema['~standard'] },
})

export const postSuperannuationsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': BenefitSchema['~standard'] },
  response: { '~standard': SuperannuationObjectSchema['~standard'] },
})

export const getSuperannuationsSuperannuationIDHandler = defineHandler({
  param: { '~standard': type({ SuperannuationID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': SuperannuationObjectSchema['~standard'] },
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

export const getPayRunCalendarsPayrollCalendarIDHandler = defineHandler({
  param: { '~standard': type({ PayrollCalendarID: 'string.uuid' })['~standard'] },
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

export const postPayRunsHandler = defineHandler({
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': PayRunSchema['~standard'] },
  response: { '~standard': PayRunObjectSchema['~standard'] },
})

export const getPayRunsPayRunIDHandler = defineHandler({
  param: { '~standard': type({ PayRunID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PayRunObjectSchema['~standard'] },
})

export const getPaySlipsHandler = defineHandler({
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
  response: { '~standard': PaySlipsSchema['~standard'] },
})

export const getPaySlipsPaySlipIDHandler = defineHandler({
  param: { '~standard': type({ PaySlipID: 'string.uuid' })['~standard'] },
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': PaySlipObjectSchema['~standard'] },
})

export const putPaySlipsPaySlipIDHandler = defineHandler({
  param: { '~standard': type({ PaySlipID: 'string.uuid' })['~standard'] },
  header: {
    '~standard': type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })['~standard'],
  },
  json: { '~standard': PaySlipSchema['~standard'] },
  response: { '~standard': PaySlipObjectSchema['~standard'] },
})

export const getSettingsHandler = defineHandler({
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': SettingsSchema['~standard'] },
})

export const getSettingsTrackingCategoriesHandler = defineHandler({
  header: { '~standard': type({ 'xero-tenant-id': 'string' })['~standard'] },
  response: { '~standard': TrackingCategoriesSchema['~standard'] },
})
