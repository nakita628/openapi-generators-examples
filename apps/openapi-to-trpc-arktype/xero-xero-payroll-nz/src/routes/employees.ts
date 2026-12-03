import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  BankAccountSchema,
  EarningsTemplateObjectSchema,
  EarningsTemplatesSchema,
  EmployeeEarningsTemplatesSchema,
  EmployeeLeaveBalancesSchema,
  EmployeeLeaveObjectSchema,
  EmployeeLeaveSetupObjectSchema,
  EmployeeLeaveTypeObjectSchema,
  EmployeeLeaveTypesSchema,
  EmployeeLeavesSchema,
  EmployeeObjectSchema,
  EmployeeOpeningBalancesObjectSchema,
  EmployeeOpeningBalancesSchema,
  EmployeePayTemplatesSchema,
  EmployeeSchema,
  EmployeeTaxObjectSchema,
  EmployeeWorkingPatternWithWorkingWeeksObjectSchema,
  EmployeeWorkingPatternsObjectSchema,
  EmployeesSchema,
  EmploymentObjectSchema,
  LeavePeriodSchema,
  LeavePeriodsSchema,
  PaymentMethodObjectSchema,
  SalaryAndWageObjectSchema,
  SalaryAndWagesSchema,
  TaxCodeSchema,
  WorkingWeeksSchema,
} from '../components'

const t = initTRPC.create()

export const EmployeesRouter = t.router({
  getEmployees: t.procedure
    .input(type({ 'filter?': 'string', 'page?': 'number.integer' }))
    .output(EmployeesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployees: t.procedure
    .input(EmployeeSchema)
    .output(EmployeeObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeID: t.procedure
    .input(type({ EmployeeID: 'string.uuid' }))
    .output(EmployeeObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployeesEmployeeID: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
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
      }),
    )
    .output(EmployeeObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDEmployment: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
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
      }),
    )
    .output(EmploymentObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDTax: t.procedure
    .input(type({ EmployeeID: 'string.uuid' }))
    .output(EmployeeTaxObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDTax: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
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
        'esctRatePercentage?': type('number').describe(
          'Employer superannuation contribution tax rate.',
        ),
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
      }),
    )
    .output(EmployeeTaxObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDOpeningBalances: t.procedure
    .input(type({ EmployeeID: 'string.uuid' }))
    .output(EmployeeOpeningBalancesObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDOpeningBalances: t.procedure
    .input(type({ EmployeeID: 'string.uuid', body: EmployeeOpeningBalancesSchema }))
    .output(EmployeeOpeningBalancesObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDLeave: t.procedure
    .input(type({ EmployeeID: 'string.uuid' }))
    .output(EmployeeLeavesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDLeave: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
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
      }),
    )
    .output(EmployeeLeaveObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployeesEmployeeIDLeaveLeaveID: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
        LeaveID: 'string.uuid',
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
      }),
    )
    .output(EmployeeLeaveObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployeesEmployeeIDLeaveLeaveID: t.procedure
    .input(type({ EmployeeID: 'string.uuid', LeaveID: 'string.uuid' }))
    .output(EmployeeLeaveObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDLeaveBalances: t.procedure
    .input(type({ EmployeeID: 'string.uuid' }))
    .output(EmployeeLeaveBalancesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDLeavePeriods: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(LeavePeriodsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDLeaveSetup: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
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
      }),
    )
    .output(EmployeeLeaveSetupObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDLeaveTypes: t.procedure
    .input(type({ EmployeeID: 'string.uuid' }))
    .output(EmployeeLeaveTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDLeaveTypes: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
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
      }),
    )
    .output(EmployeeLeaveTypeObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDPaymentMethods: t.procedure
    .input(type({ EmployeeID: 'string.uuid' }))
    .output(PaymentMethodObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDPaymentMethods: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
        'paymentMethod?': type("'Cheque' | 'Electronically' | 'Manual'").describe(
          'The payment method code',
        ),
        'bankAccounts?': type(BankAccountSchema).array(),
      }),
    )
    .output(PaymentMethodObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDPayTemplates: t.procedure
    .input(type({ EmployeeID: 'string.uuid' }))
    .output(EmployeePayTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDPayTemplatesEarnings: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
        'payTemplateEarningID?': type('string.uuid').describe(
          'The Xero identifier for the earnings template',
        ),
        'ratePerUnit?': type('number').describe('The rate per unit'),
        'numberOfUnits?': type('number').describe('The rate per unit'),
        'fixedAmount?': type('number').describe('The fixed amount per period'),
        'earningsRateID?': type('string.uuid').describe(
          'The corresponding earnings rate identifier',
        ),
        'name?': type('string').describe('The read-only name of the Earning Template.'),
      }),
    )
    .output(EarningsTemplateObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningID: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
        PayTemplateEarningID: 'string.uuid',
        'payTemplateEarningID?': type('string.uuid').describe(
          'The Xero identifier for the earnings template',
        ),
        'ratePerUnit?': type('number').describe('The rate per unit'),
        'numberOfUnits?': type('number').describe('The rate per unit'),
        'fixedAmount?': type('number').describe('The fixed amount per period'),
        'earningsRateID?': type('string.uuid').describe(
          'The corresponding earnings rate identifier',
        ),
        'name?': type('string').describe('The read-only name of the Earning Template.'),
      }),
    )
    .output(EarningsTemplateObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningID: t.procedure
    .input(type({ EmployeeID: 'string.uuid', PayTemplateEarningID: 'string.uuid' }))
    .output(EarningsTemplateObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDPayTemplateEarnings: t.procedure
    .input(type({ EmployeeID: 'string.uuid', body: EarningsTemplatesSchema }))
    .output(EmployeeEarningsTemplatesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDSalaryAndWages: t.procedure
    .input(type({ EmployeeID: 'string.uuid', 'page?': 'number.integer' }))
    .output(SalaryAndWagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDSalaryAndWages: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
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
      }),
    )
    .output(SalaryAndWageObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: t.procedure
    .input(type({ EmployeeID: 'string.uuid', SalaryAndWagesID: 'string.uuid' }))
    .output(SalaryAndWagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
        SalaryAndWagesID: 'string.uuid',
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
      }),
    )
    .output(SalaryAndWageObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: t.procedure
    .input(type({ EmployeeID: 'string.uuid', SalaryAndWagesID: 'string.uuid' }))
    .output(SalaryAndWageObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDWorkingPatterns: t.procedure
    .input(type({ EmployeeID: 'string.uuid' }))
    .output(EmployeeWorkingPatternsObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDWorkingPatterns: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
        effectiveFrom: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('The effective date of the corresponding salary and wages'),
        workingWeeks: WorkingWeeksSchema,
      }),
    )
    .output(EmployeeWorkingPatternWithWorkingWeeksObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternID: t.procedure
    .input(type({ EmployeeID: 'string.uuid', EmployeeWorkingPatternID: 'string.uuid' }))
    .output(EmployeeWorkingPatternWithWorkingWeeksObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternID: t.procedure
    .input(type({ EmployeeID: 'string.uuid', EmployeeWorkingPatternID: 'string.uuid' }))
    .output(EmployeeLeaveObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
