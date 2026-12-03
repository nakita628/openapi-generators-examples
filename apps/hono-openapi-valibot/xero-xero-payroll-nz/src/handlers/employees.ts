import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ProblemSchema,
  EmployeesSchema,
  EmployeeObjectSchema,
  EmployeeSchema,
  EmploymentObjectSchema,
  EmploymentSchema,
  EmployeeTaxObjectSchema,
  EmployeeTaxSchema,
  EmployeeOpeningBalancesObjectSchema,
  EmployeeOpeningBalancesSchema,
  EmployeeLeavesSchema,
  EmployeeLeaveObjectSchema,
  EmployeeLeaveSchema,
  LeavePeriodsSchema,
  EmployeeLeaveBalancesSchema,
  EmployeeLeaveTypesSchema,
  EmployeeLeaveSetupObjectSchema,
  EmployeeLeaveSetupSchema,
  EmployeeLeaveTypeObjectSchema,
  EmployeeLeaveTypeSchema,
  EmployeePayTemplatesSchema,
  EmployeeEarningsTemplatesSchema,
  EarningsTemplatesSchema,
  EarningsTemplateObjectSchema,
  EarningsTemplateSchema,
  PaymentMethodObjectSchema,
  PaymentMethodSchema,
  SalaryAndWagesSchema,
  SalaryAndWageObjectSchema,
  SalaryAndWageSchema,
  EmployeeWorkingPatternsObjectSchema,
  EmployeeWorkingPatternWithWorkingWeeksRequestSchema,
  EmployeeWorkingPatternWithWorkingWeeksObjectSchema,
} from '../components'

export const employeesHandler = new Hono()
  .get(
    '/Employees',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployees',
      summary: 'Retrieves employees',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeesSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-24T20:16:14.6198711',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 8 },
                problem: null,
                employees: [
                  {
                    employeeID: '68342973-c405-4b86-b5d3-d7b877c27995',
                    firstName: 'Casual',
                    lastName: 'Worker',
                    dateOfBirth: '1990-12-01T00:00:00',
                    gender: 'M',
                    email: null,
                    phoneNumber: null,
                    startDate: '2019-02-07T00:00:00',
                    address: {
                      addressLine1: '30 King ST',
                      addressLine2: null,
                      city: 'Rangiora',
                      suburb: null,
                      countryName: 'NEW ZEALAND',
                      postCode: '7400',
                    },
                    payrollCalendarID: '9aa56064-990f-4ad3-a189-d966d8f6a030',
                    updatedDateUTC: '2019-09-24T05:08:45',
                    createdDateUTC: '2019-09-22T23:58:23',
                    endDate: null,
                    engagementType: 'Casual',
                    fixedTermEndDate: null,
                  },
                  {
                    employeeID: '1c4f0c92-03ad-43f2-a690-ee51397ece6a',
                    firstName: 'GST',
                    lastName: 'Contractor',
                    dateOfBirth: null,
                    gender: null,
                    email: null,
                    phoneNumber: null,
                    startDate: '2019-01-30T00:00:00',
                    address: {
                      addressLine1: null,
                      addressLine2: null,
                      city: null,
                      suburb: null,
                      countryName: null,
                      postCode: null,
                    },
                    payrollCalendarID: '9aa56064-990f-4ad3-a189-d966d8f6a030',
                    updatedDateUTC: '2019-09-23T00:16:25',
                    createdDateUTC: '2019-09-23T00:12:16',
                    endDate: null,
                    engagementType: null,
                    fixedTermEndDate: null,
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'createEmployee',
      summary: 'Creates an employees',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-24T20:27:22.5779577',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                employee: {
                  employeeID: '658be485-3feb-402e-9e77-ac17623aad42',
                  firstName: 'Mike',
                  lastName: 'Johntzxzpxhmkgson',
                  dateOfBirth: '2000-01-01T00:00:00',
                  gender: 'M',
                  email: '83139@starkindustries.com',
                  phoneNumber: null,
                  startDate: null,
                  address: {
                    addressLine1: '101 Green St',
                    addressLine2: null,
                    city: 'San Francisco',
                    suburb: null,
                    countryName: null,
                    postCode: '4351',
                  },
                  payrollCalendarID: null,
                  updatedDateUTC: '2020-08-24T20:27:22',
                  createdDateUTC: '2020-08-24T20:27:22',
                  endDate: null,
                  engagementType: null,
                  fixedTermEndDate: null,
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployee',
      summary: 'Retrieves an employees using a unique employee ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-24T20:16:15.3542191',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                employee: {
                  employeeID: '68342973-c405-4b86-b5d3-d7b877c27995',
                  firstName: 'Casual',
                  lastName: 'Worker',
                  dateOfBirth: '1990-12-01T00:00:00',
                  gender: 'M',
                  email: null,
                  phoneNumber: null,
                  startDate: '2019-02-07T00:00:00',
                  address: {
                    addressLine1: '30 King ST',
                    addressLine2: null,
                    city: 'Rangiora',
                    suburb: null,
                    countryName: 'NEW ZEALAND',
                    postCode: '7400',
                  },
                  payrollCalendarID: '9aa56064-990f-4ad3-a189-d966d8f6a030',
                  updatedDateUTC: '2019-09-24T05:08:45',
                  createdDateUTC: '2019-09-22T23:58:23',
                  endDate: null,
                  engagementType: 'FixedTerm',
                  fixedTermEndDate: '2026-01-01T00:00:00',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'updateEmployee',
      summary: 'Updates an existing employee',
      responses: {
        '200': {
          description: 'successful response',
          content: {
            'application/json': {
              schema: resolver(EmployeeObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-24T20:29:43.3452832',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                employee: {
                  employeeID: '68342973-c405-4b86-b5d3-d7b877c27995',
                  firstName: 'Tony',
                  lastName: 'Starkgtrzgquusrson',
                  dateOfBirth: '1999-01-01T00:00:00',
                  gender: 'M',
                  email: '58315@starkindustries.com',
                  phoneNumber: null,
                  startDate: '2019-02-07T00:00:00',
                  address: {
                    addressLine1: '101 Green St',
                    addressLine2: null,
                    city: 'San Francisco',
                    suburb: null,
                    countryName: null,
                    postCode: '4432',
                  },
                  payrollCalendarID: '9aa56064-990f-4ad3-a189-d966d8f6a030',
                  updatedDateUTC: '2020-08-24T20:29:43',
                  createdDateUTC: '2019-09-22T23:58:23',
                  endDate: null,
                  engagementType: null,
                  fixedTermEndDate: null,
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EmployeeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Employment',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'createEmployment',
      summary: 'Creates an employment detail for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmploymentObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-24T20:53:58.8624623',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                employment: {
                  payrollCalendarID: '9aa56064-990f-4ad3-a189-d966d8f6a030',
                  startDate: '2020-09-02T00:00:00',
                  engagementType: 'FixedTerm',
                  fixedTermEndDate: '2026-01-01T00:00:00',
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EmploymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Tax',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployeeTax',
      summary: 'Retrieves tax records for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeTaxObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-24T20:57:27.5434491',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                employeeTax: {
                  irdNumber: '111111111',
                  taxCode: 'M',
                  esctRatePercentage: 17.5,
                  isEligibleForKiwiSaver: true,
                  hasSpecialStudentLoanRate: false,
                  specialStudentLoanRatePercentage: null,
                  specialTaxRatePercentage: null,
                  kiwiSaverContributions: 'MakeContributions',
                  kiwiSaverStatus: 'ActiveKiwiSaverMember',
                  kiwiSaverOptOutDate: null,
                  kiwiSaverContributionHolidayEndDate: null,
                  kiwiSaverEmployeeContributionRatePercentage: 3,
                  kiwiSaverEmployerContributionRatePercentage: 3,
                  kiwiSaverEmployerSalarySacrificeContributionRatePercentage: 0,
                  hasStudentLoanBalance: false,
                  studentLoanBalance: null,
                  studentLoanAsAt: null,
                  registeredForGST: null,
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Tax',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'updateEmployeeTax',
      summary: 'Updates the tax records for a specific employee',
      description:
        'Replaces the entire EmployeeTax record. This is not a partial update. Any field omitted from the request is treated as null and overwrites the stored value. To change individual fields, GET the current record, merge your changes, remove deprecated fields such as isEligibleForKiwiSaver, and POST the complete object.',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeTaxObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-24T20:57:27.5434491',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                employeeTax: {
                  irdNumber: '111111111',
                  taxCode: 'M',
                  esctRatePercentage: 17.5,
                  isEligibleForKiwiSaver: true,
                  hasSpecialStudentLoanRate: false,
                  specialStudentLoanRatePercentage: null,
                  specialTaxRatePercentage: null,
                  kiwiSaverContributions: 'MakeContributions',
                  kiwiSaverStatus: 'ActiveKiwiSaverMember',
                  kiwiSaverOptOutDate: null,
                  kiwiSaverContributionHolidayEndDate: null,
                  kiwiSaverEmployeeContributionRatePercentage: 3,
                  kiwiSaverEmployerContributionRatePercentage: 3,
                  kiwiSaverEmployerSalarySacrificeContributionRatePercentage: 0,
                  hasStudentLoanBalance: false,
                  studentLoanBalance: null,
                  studentLoanAsAt: null,
                  registeredForGST: null,
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EmployeeTaxSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/OpeningBalances',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployeeOpeningBalances',
      summary: 'Retrieves the opening balance for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeOpeningBalancesObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T20:00:07.7343966',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 8 },
                problem: null,
                openingBalances: [
                  {
                    periodEndDate: '2020-10-01T00:00:00',
                    daysPaid: 3,
                    unpaidWeeks: 2,
                    grossEarnings: 40,
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/OpeningBalances',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'createEmployeeOpeningBalances',
      summary: 'Creates opening balances for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeOpeningBalancesObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T19:55:36.539949',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                openingBalances: [
                  {
                    periodEndDate: '2020-10-01T00:00:00',
                    daysPaid: 3,
                    unpaidWeeks: 2,
                    grossEarnings: 40,
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EmployeeOpeningBalancesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Leave',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployeeLeaves',
      summary: 'Retrieves leave records for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeavesSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-26T16:57:18.4657329',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leave: [
                  {
                    leaveID: 'e311d45f-122e-4fbf-b068-4e3f92dd2729',
                    leaveTypeID: '0441497f-5dc7-4cd3-a90d-f2e07e21b2a6',
                    description: 'Holiday Pay Payout',
                    startDate: '2019-07-01T00:00:00',
                    endDate: '2019-07-07T00:00:00',
                    periods: [
                      {
                        periodStartDate: '2019-07-01T00:00:00',
                        periodEndDate: '2019-07-07T00:00:00',
                        numberOfUnits: 36,
                        periodStatus: 'Completed',
                        typeOfUnits: 'Hours',
                        numberOfUnitsTaken: 1,
                        typeOfUnitsTaken: 'Weeks',
                      },
                    ],
                    updatedDateUTC: '2019-09-24T05:08:44',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Leave',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'createEmployeeLeave',
      summary: 'Creates leave records for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-26T20:29:55.4086404',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leave: {
                  leaveID: '82a04ba6-a5cc-4e7d-86d4-b9f381a494e8',
                  leaveTypeID: 'b0b1b79e-2a25-46c2-ad08-ca25ef48d7e4',
                  description: 'Creating a Description',
                  startDate: '2020-04-24T00:00:00',
                  endDate: '2020-04-26T00:00:00',
                  periods: [
                    {
                      periodStartDate: '2020-04-20T00:00:00',
                      periodEndDate: '2020-04-26T00:00:00',
                      numberOfUnits: 0,
                      periodStatus: 'Approved',
                      typeOfUnits: 'Hours',
                      numberOfUnitsTaken: 0.2,
                      typeOfUnitsTaken: 'Weeks',
                    },
                  ],
                  updatedDateUTC: '2020-08-26T20:29:55.2151561',
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EmployeeLeaveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID/Leave/:LeaveID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'updateEmployeeLeave',
      summary: 'Updates leave records for a specific employee',
      responses: {
        '200': {
          description: 'successful response',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-26T20:29:55.8432792',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leave: {
                  leaveID: '82a04ba6-a5cc-4e7d-86d4-b9f381a494e8',
                  leaveTypeID: 'b0b1b79e-2a25-46c2-ad08-ca25ef48d7e4',
                  description: 'Creating a Description',
                  startDate: '2020-04-24T00:00:00',
                  endDate: '2020-04-26T00:00:00',
                  periods: [
                    {
                      periodStartDate: '2020-04-20T00:00:00',
                      periodEndDate: '2020-04-26T00:00:00',
                      numberOfUnits: 1,
                      periodStatus: 'Approved',
                    },
                  ],
                  updatedDateUTC: '2020-08-26T20:29:55.8854536',
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        LeaveID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EmployeeLeaveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/Leave/:LeaveID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'deleteEmployeeLeave',
      summary: 'Deletes a leave record for a specific employee',
      responses: {
        '200': {
          description: 'successful response',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-26T22:11:10.809249',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        LeaveID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['c4be24e5-e840-4c92-9eaa-2d86cd596314'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/LeaveBalances',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployeeLeaveBalances',
      summary: 'Retrieves leave balances for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveBalancesSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-26T22:26:48.0448356',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 4 },
                problem: null,
                leaveBalances: [
                  {
                    name: 'Holiday Pay',
                    leaveTypeID: '0441497f-5dc7-4cd3-a90d-f2e07e21b2a6',
                    balance: 0,
                    typeOfUnits: 'Dollars',
                  },
                  {
                    name: 'Annual Leave',
                    leaveTypeID: 'b0b1b79e-2a25-46c2-ad08-ca25ef48d7e4',
                    balance: 0,
                    typeOfUnits: 'Hours',
                  },
                  {
                    name: 'Sick Leave',
                    leaveTypeID: 'f2f994cf-1899-46f3-ad4f-5d92d78c3719',
                    balance: 0,
                    typeOfUnits: 'Hours',
                  },
                  {
                    name: 'Alternative Holidays',
                    leaveTypeID: '34129765-11cb-4d8c-b568-84a2219beda3',
                    balance: 0,
                    typeOfUnits: 'Hours',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/LeavePeriods',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployeeLeavePeriods',
      summary: 'Retrieves leave periods for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(LeavePeriodsSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T13:35:49.4407417',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                periods: [
                  {
                    periodStartDate: '2020-02-24T00:00:00',
                    periodEndDate: '2020-03-01T00:00:00',
                    numberOfUnits: 24,
                    periodStatus: 'Estimated',
                    typeOfUnits: 'Hours',
                    numberOfUnitsTaken: 0.6,
                    typeOfUnitsTaken: 'Weeks',
                  },
                  {
                    periodStartDate: '2020-03-02T00:00:00',
                    periodEndDate: '2020-03-08T00:00:00',
                    numberOfUnits: 40,
                    periodStatus: 'Estimated',
                    typeOfUnits: 'Hours',
                    numberOfUnitsTaken: 1,
                    typeOfUnitsTaken: 'Weeks',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/LeaveSetup',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'createEmployeeLeaveSetup',
      summary:
        'Creates a leave set-up for a specific employee. This is required before viewing, configuring and requesting leave for an employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveSetupObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-26T16:50:48.7245664',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leaveSetup: {
                  includeHolidayPay: null,
                  holidayPayOpeningBalance: 10,
                  annualLeaveOpeningBalance: 100,
                  negativeAnnualLeaveBalancePaidAmount: null,
                  sickLeaveToAccrueAnnually: 20,
                  sickLeaveMaximumToAccrue: null,
                  sickLeaveOpeningBalance: 10,
                  sickLeaveScheduleOfAccrual: 'OnAnniversaryDate',
                  sickLeaveAnniversaryDate: '2023-12-31',
                  annualLeaveAnniversaryDate: '2023-12-31',
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EmployeeLeaveSetupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/LeaveTypes',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployeeLeaveTypes',
      summary: 'Retrieves leave types for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveTypesSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T14:25:16.004485',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leaveTypes: [
                  {
                    leaveTypeID: '0441497f-5dc7-4cd3-a90d-f2e07e21b2a6',
                    scheduleOfAccrual: 'PercentageOfGrossEarnings',
                    maximumToAccrue: 0,
                    openingBalance: 0,
                    rateAccruedHourly: null,
                    percentageOfGrossEarnings: 8,
                    includeHolidayPayEveryPay: true,
                    showAnnualLeaveInAdvance: null,
                    annualLeaveTotalAmountPaid: null,
                    scheduleOfAccrualDate: null,
                    unitsAccruedAnnually: 0,
                    typeOfUnitsToAccrue: 'Weeks',
                    openingBalanceTypeOfUnits: 'Weeks',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/LeaveTypes',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'createEmployeeLeaveType',
      summary: 'Creates leave type records for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveTypeObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T14:31:54.3370081',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leaveType: {
                  leaveTypeID: '35da97ae-05b9-427f-9a98-69157ba42cec',
                  scheduleOfAccrual: 'AnnuallyAfter6Months',
                  maximumToAccrue: 80,
                  openingBalance: 100,
                  rateAccruedHourly: null,
                  percentageOfGrossEarnings: 0,
                  includeHolidayPayEveryPay: null,
                  showAnnualLeaveInAdvance: null,
                  annualLeaveTotalAmountPaid: null,
                  scheduleOfAccrualDate: null,
                  unitsAccruedAnnually: 0,
                  typeOfUnitsToAccrue: 'Hours',
                  openingBalanceTypeOfUnits: 'Hours',
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EmployeeLeaveTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/PaymentMethods',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployeePaymentMethod',
      summary: 'Retrieves available payment methods for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(PaymentMethodObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-26T23:34:53.6856317',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                paymentMethod: {
                  bankAccounts: [
                    {
                      accountName: 'Casual Worker',
                      accountNumber: '0607050201419000',
                      sortCode: null,
                      particulars: null,
                      code: null,
                      dollarAmount: null,
                      reference: '',
                      calculationType: 'Balance',
                    },
                  ],
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/PaymentMethods',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'createEmployeePaymentMethod',
      summary: 'Creates a payment method for an employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(PaymentMethodObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-26T23:34:53.6856317',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                paymentMethod: {
                  bankAccounts: [
                    {
                      accountName: 'Casual Worker',
                      accountNumber: '0607050201419000',
                      sortCode: null,
                      particulars: null,
                      code: null,
                      dollarAmount: null,
                      reference: '',
                      calculationType: 'Balance',
                    },
                  ],
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', PaymentMethodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/PayTemplates',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployeePayTemplates',
      summary: 'Retrieves pay templates for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeePayTemplatesSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T15:09:19.0627389',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 0, itemCount: 0 },
                problem: null,
                payTemplate: {
                  employeeID: '68342973-c405-4b86-b5d3-d7b877c27995',
                  earningTemplates: [
                    {
                      payTemplateEarningID: '1527cf6c-93db-41bf-aba2-9d6af1d3c499',
                      ratePerUnit: 20,
                      numberOfUnits: 8,
                      fixedAmount: null,
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      name: 'Ordinary Time',
                    },
                  ],
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/PayTemplates/Earnings',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'createEmployeeEarningsTemplate',
      summary: 'Creates earnings template records for an employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EarningsTemplateObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T14:48:24.6032145',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                earningTemplate: {
                  payTemplateEarningID: '11b4e492-5d56-4eac-a9ce-687d7b9a4a84',
                  ratePerUnit: 20,
                  numberOfUnits: 8,
                  fixedAmount: null,
                  earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                  name: 'Ordinary Time',
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EarningsTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID/PayTemplates/Earnings/:PayTemplateEarningID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'updateEmployeeEarningsTemplate',
      summary: 'Updates an earnings template records for an employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EarningsTemplateObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T18:54:08.6524341',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                earningTemplate: {
                  payTemplateEarningID: '1527cf6c-93db-41bf-aba2-9d6af1d3c499',
                  ratePerUnit: 25,
                  numberOfUnits: 4,
                  fixedAmount: null,
                  earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                  name: 'Ordinary Time',
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        PayTemplateEarningID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EarningsTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/PayTemplates/Earnings/:PayTemplateEarningID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'deleteEmployeeEarningsTemplate',
      summary: "Deletes an employee's earnings template record",
      responses: {
        '200': {
          description: 'deletion successful',
          content: {
            'application/json': {
              schema: resolver(EarningsTemplateObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T18:54:09.1368544',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        PayTemplateEarningID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/PayTemplateEarnings',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'createMultipleEmployeeEarningsTemplate',
      summary: 'Creates multiple employee earnings template records for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeEarningsTemplatesSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T15:01:52.9369043',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                earningTemplates: [
                  {
                    payTemplateEarningID: '1527cf6c-93db-41bf-aba2-9d6af1d3c499',
                    ratePerUnit: 20,
                    numberOfUnits: 8,
                    fixedAmount: null,
                    earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                    name: 'Ordinary Time',
                  },
                  {
                    payTemplateEarningID: '92e757cc-b026-404d-804e-9dc2047a03e6',
                    ratePerUnit: 0,
                    numberOfUnits: 8,
                    fixedAmount: null,
                    earningsRateID: '65b83d94-f20f-45e1-85ae-387fcf460c26',
                    name: 'Salary',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EarningsTemplatesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/SalaryAndWages',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployeeSalaryAndWages',
      summary: "Retrieves an employee's salary and wages",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(SalaryAndWagesSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T00:25:03.6697493',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 2 },
                problem: null,
                salaryAndWages: [
                  {
                    salaryAndWagesID: 'b0026f5a-fa8e-43aa-95e4-cec3c0972e39',
                    earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                    numberOfUnitsPerWeek: 0,
                    ratePerUnit: 25,
                    numberOfUnitsPerDay: 0,
                    daysPerWeek: 0,
                    effectiveFrom: '2019-02-07T00:00:00',
                    annualSalary: 25,
                    status: 'Active',
                    paymentType: 'Hourly',
                    workPatternType: 'DaysAndHours',
                  },
                  {
                    salaryAndWagesID: '0211c70c-93d5-4da1-a570-b66d8df2ca15',
                    earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                    numberOfUnitsPerWeek: 2,
                    ratePerUnit: null,
                    numberOfUnitsPerDay: 2,
                    daysPerWeek: 1,
                    effectiveFrom: '2020-05-01T00:00:00',
                    annualSalary: 100,
                    status: 'Active',
                    paymentType: 'Salary',
                    workPatternType: 'DaysAndHours',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/SalaryAndWages',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'createEmployeeSalaryAndWage',
      summary: 'Creates an employee salary and wage record',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(SalaryAndWageObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T00:22:47.464262',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                salaryAndWages: {
                  salaryAndWagesID: '0211c70c-93d5-4da1-a570-b66d8df2ca15',
                  earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                  numberOfUnitsPerWeek: 2,
                  ratePerUnit: null,
                  numberOfUnitsPerDay: 2,
                  daysPerWeek: 1,
                  effectiveFrom: '2020-05-01T00:00:00',
                  annualSalary: 100,
                  status: 'Active',
                  paymentType: 'Salary',
                  workPatternType: 'DaysAndHours',
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', SalaryAndWageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployeeSalaryAndWage',
      summary:
        "Retrieves an employee's salary and wages record by using a unique salary and wage ID",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(SalaryAndWagesSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T00:25:03.8641784',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                salaryAndWages: [
                  {
                    salaryAndWagesID: 'b0026f5a-fa8e-43aa-95e4-cec3c0972e39',
                    earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                    numberOfUnitsPerWeek: 0,
                    ratePerUnit: 25,
                    numberOfUnitsPerDay: 0,
                    daysPerWeek: 0,
                    effectiveFrom: '2019-02-07T00:00:00',
                    annualSalary: 25,
                    status: 'Active',
                    paymentType: 'Hourly',
                    workPatternType: 'DaysAndHours',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        SalaryAndWagesID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'updateEmployeeSalaryAndWage',
      summary: "Updates an employee's salary and wages record",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(SalaryAndWageObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T00:25:11.4976642',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                salaryAndWages: {
                  salaryAndWagesID: '1912d614-99d0-43e6-8d63-5b539dcfe358',
                  earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                  numberOfUnitsPerWeek: 3,
                  ratePerUnit: null,
                  numberOfUnitsPerDay: 3,
                  daysPerWeek: 1,
                  effectiveFrom: '2020-05-15T00:00:00',
                  annualSalary: 101,
                  status: 'Active',
                  paymentType: 'Salary',
                  workPatternType: 'RegularWeek',
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        SalaryAndWagesID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', SalaryAndWageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/SalaryAndWages/:SalaryAndWagesID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'deleteEmployeeSalaryAndWage',
      summary: "Deletes an employee's salary and wages record",
      responses: {
        '200': {
          description: 'deletion successful',
          content: {
            'application/json': {
              schema: resolver(SalaryAndWageObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T00:25:11.5391097',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        SalaryAndWagesID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Working-Patterns',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployeeWorkingPatterns',
      summary: "Retrieves employee's working patterns",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeWorkingPatternsObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-24T20:16:15.3542191',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 2 },
                problem: null,
                payeeWorkingPatterns: [
                  {
                    payeeWorkingPatternID: 'd0a325df-c9d5-4246-9e95-5172328a729b',
                    effectiveFrom: '2020-01-01T00:00:00',
                  },
                  {
                    payeeWorkingPatternID: 'af50c5d4-a0f5-4306-ad61-8505b8ec6286',
                    effectiveFrom: '2024-07-09T00:00:00',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Employees/:EmployeeID/Working-Patterns',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'createEmployeeWorkingPattern',
      summary: 'Creates an employee working pattern',
      responses: {
        '200': {
          description: 'employee working pattern correctly added',
          content: {
            'application/json': {
              schema: resolver(EmployeeWorkingPatternWithWorkingWeeksObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-24T20:53:58.8624623',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                payeeWorkingPattern: {
                  payeeWorkingPatternID: 'd0a325df-c9d5-4246-9e95-5172328a729b',
                  effectiveFrom: '2020-01-01T00:00:00',
                  workingWeeks: [
                    {
                      monday: 0,
                      tuesday: 3,
                      wednesday: 0,
                      thursday: 0,
                      friday: 0,
                      saturday: 0,
                      sunday: 0,
                    },
                  ],
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EmployeeWorkingPatternWithWorkingWeeksRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Working-Patterns/:EmployeeWorkingPatternID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEmployeeWorkingPattern',
      summary: "Retrieves employee's working patterns",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeWorkingPatternWithWorkingWeeksObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-24T20:16:15.3542191',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                payeeWorkingPattern: {
                  payeeWorkingPatternID: 'd0a325df-c9d5-4246-9e95-5172328a729b',
                  effectiveFrom: '2020-01-01T00:00:00',
                  workingWeeks: [
                    {
                      monday: 0,
                      tuesday: 3,
                      wednesday: 0,
                      thursday: 0,
                      friday: 0,
                      saturday: 0,
                      sunday: 0,
                    },
                  ],
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        EmployeeWorkingPatternID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Employees/:EmployeeID/Working-Patterns/:EmployeeWorkingPatternID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollNz'],
      operationId: 'deleteEmployeeWorkingPattern',
      summary: "deletes employee's working patterns",
      responses: {
        '200': {
          description: 'successful response',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-26T22:11:10.809249',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        EmployeeID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
        ),
        EmployeeWorkingPatternID: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09f3b118db9c'] }),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
