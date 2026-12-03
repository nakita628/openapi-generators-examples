import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  BankAccountSchema,
  ContractsSchema,
  EarningsTemplateObjectSchema,
  EarningsTemplatesSchema,
  EmployeeLeaveBalancesSchema,
  EmployeeLeaveObjectSchema,
  EmployeeLeaveTypeObjectSchema,
  EmployeeLeaveTypesSchema,
  EmployeeLeavesSchema,
  EmployeeObjectSchema,
  EmployeeOpeningBalancesObjectSchema,
  EmployeePayTemplateObjectSchema,
  EmployeePayTemplatesSchema,
  EmployeeSchema,
  EmployeeStatutoryLeaveBalanceObjectSchema,
  EmployeeTaxObjectSchema,
  EmployeesSchema,
  EmploymentObjectSchema,
  LeavePeriodSchema,
  LeavePeriodsSchema,
  NICategoryLetterSchema,
  NICategorySchema,
  PaymentMethodObjectSchema,
  SalaryAndWageObjectSchema,
  SalaryAndWagesSchema,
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
        'nationalInsuranceNumber?': type('string').describe(
          'National insurance number of the employee',
        ),
        'isOffPayrollWorker?': type('boolean').describe(
          'Whether the employee is an off payroll worker',
        ),
        'contracts?': type(ContractsSchema).array().describe("The employee's contracts"),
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
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe('Start date of the employment (YYYY-MM-DD)'),
        employeeNumber: type('string').describe('The employment number of the employee'),
        'niCategory?': NICategoryLetterSchema,
        niCategories: type(NICategorySchema).array().describe("The employee's NI categories"),
        'contracts?': type(ContractsSchema).array().describe("The employee's contracts"),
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
  getEmployeesEmployeeIDUkopeningbalances: t.procedure
    .input(type({ EmployeeID: 'string.uuid' }))
    .output(EmployeeOpeningBalancesObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployeesEmployeeIDUkopeningbalances: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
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
      }),
    )
    .output(EmployeeOpeningBalancesObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDUkopeningbalances: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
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
      }),
    )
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
  getEmployeesEmployeeIDLeaveLeaveID: t.procedure
    .input(type({ EmployeeID: 'string.uuid', LeaveID: 'string.uuid' }))
    .output(EmployeeLeaveObjectSchema)
    .query(() => {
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
  getEmployeesEmployeeIDStatutoryLeaveBalance: t.procedure
    .input(
      type({
        EmployeeID: 'string.uuid',
        'LeaveType?': 'string',
        'AsOfDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(EmployeeStatutoryLeaveBalanceObjectSchema)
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
        paymentMethod: type("'Cheque' | 'Electronically' | 'Manual'").describe(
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
    .output(EmployeePayTemplateObjectSchema)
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployeesEmployeeIDPaytemplateearnings: t.procedure
    .input(type({ EmployeeID: 'string.uuid', body: EarningsTemplatesSchema }))
    .output(EmployeePayTemplatesSchema)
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
      }),
    )
    .output(SalaryAndWageObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID: t.procedure
    .input(type({ EmployeeID: 'string.uuid', SalaryAndWagesID: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
