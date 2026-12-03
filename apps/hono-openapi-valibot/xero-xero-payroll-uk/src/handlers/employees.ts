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
  EmployeeOpeningBalancesObjectSchema,
  EmployeeOpeningBalancesSchema,
  EmployeeLeavesSchema,
  EmployeeLeaveObjectSchema,
  EmployeeLeaveSchema,
  LeavePeriodsSchema,
  EmployeeLeaveBalancesSchema,
  EmployeeStatutoryLeaveBalanceObjectSchema,
  EmployeeLeaveTypesSchema,
  EmployeeLeaveTypeObjectSchema,
  EmployeeLeaveTypeSchema,
  EmployeePayTemplateObjectSchema,
  EmployeePayTemplatesSchema,
  EarningsTemplatesSchema,
  EarningsTemplateObjectSchema,
  EarningsTemplateSchema,
  PaymentMethodObjectSchema,
  PaymentMethodSchema,
  SalaryAndWagesSchema,
  SalaryAndWageObjectSchema,
  SalaryAndWageSchema,
} from '../components'

export const employeesHandler = new Hono()
  .get(
    '/Employees',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getEmployees',
      summary: 'Retrieves employees',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeesSchema),
              example: {
                id: '1a14e877-773d-4cd3-b253-f559a4b4be65',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-24T18:43:43.860852',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 3 },
                problem: null,
                employees: [
                  {
                    employeeID: 'aad6b292-7b94-408b-93f6-e489867e3fb0',
                    firstName: 'Jack',
                    lastName: 'Allan',
                    dateOfBirth: '1987-12-23T00:00:00Z',
                    gender: 'M',
                    email: null,
                    phoneNumber: null,
                    startDate: '2020-02-03T00:00:00',
                    address: {
                      addressLine1: '171 Midsummer Boulevard',
                      city: 'Milton Keynes',
                      county: null,
                      countryName: 'UNITED KINGDOM',
                      postCode: 'MK9 1EB',
                    },
                    payrollCalendarID: '216d80e6-af55-47b1-b718-9457c3f5d2fe',
                    updatedDateUTC: '2020-02-13T16:23:31',
                    createdDateUTC: '2020-02-10T10:00:24',
                    isOffPayrollWorker: false,
                    contracts: [],
                  },
                  {
                    employeeID: '67e545d4-e8a6-4f98-9f63-85c2383dfe12',
                    firstName: 'Charlotte',
                    lastName: 'Danes',
                    dateOfBirth: '1993-10-24T00:00:00Z',
                    gender: 'F',
                    email: null,
                    phoneNumber: null,
                    startDate: '2020-02-03T00:00:00',
                    address: {
                      addressLine1: '171 Midsummer Blvd',
                      city: 'Milton Keynes',
                      county: null,
                      countryName: 'UNITED KINGDOM',
                      postCode: 'MK9 1EB',
                    },
                    payrollCalendarID: '5e813d9e-949c-461f-8a89-e9ee8955a254',
                    updatedDateUTC: '2020-02-13T16:48:51',
                    createdDateUTC: '2020-02-13T16:32:12',
                    isOffPayrollWorker: false,
                    contracts: [
                      {
                        publicKey: 'b4d71548-2800-4fb9-be6c-d496a617428c',
                        isFixedTerm: false,
                        employmentStatus: 'Employee',
                        contractType: 'PartTime',
                        startDate: '2020-02-03T00:00:00',
                        fixedTermEndDate: null,
                      },
                    ],
                  },
                  {
                    employeeID: 'eb4a0c3b-b0d6-440d-bccc-348b7dc92321',
                    firstName: 'Chelsea',
                    lastName: 'Serati',
                    dateOfBirth: '1976-02-16T00:00:00Z',
                    gender: 'F',
                    email: null,
                    phoneNumber: null,
                    startDate: '2019-07-01T00:00:00',
                    address: {
                      addressLine1: '171 Midsummer Boulevard',
                      city: 'Milton Keynes',
                      county: null,
                      countryName: 'UNITED KINGDOM',
                      postCode: 'MK9 1EB',
                    },
                    payrollCalendarID: 'd45bc68f-59d6-4000-929d-1058dcfa79e1',
                    updatedDateUTC: '2020-02-13T16:53:12',
                    createdDateUTC: '2020-02-13T16:46:41',
                    isOffPayrollWorker: false,
                    contracts: [
                      {
                        publicKey: '3a8243d5-a14a-4c06-a71b-930194928ee9',
                        isFixedTerm: false,
                        employmentStatus: 'Worker',
                        contractType: 'PartTime',
                        startDate: '2019-07-01T00:00:00',
                        fixedTermEndDate: null,
                      },
                      {
                        publicKey: 'ce4fe24d-bb85-4b17-a461-3e56917457d6',
                        isFixedTerm: true,
                        employmentStatus: 'Employee',
                        contractType: 'FullTime',
                        startDate: '2020-07-01T00:00:00',
                        fixedTermEndDate: '2026-08-01T00:00:00',
                        developmentalRoleDetails: {
                          developmentalRolePublicKey: '05bceb91-89c0-4ecc-864c-32a874143770',
                          startDate: '2020-07-01T00:00:00',
                          endDate: '2026-06-30T00:00:00',
                          developmentalRole: 'Apprentice',
                        },
                      },
                    ],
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
      tags: ['PayrollUk'],
      operationId: 'createEmployee',
      summary: 'Creates employees',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeObjectSchema),
              example: {
                id: '660ff206-fc4a-42f5-8f7d-de886bc2a3d3',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-25T03:12:10.406476',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                employee: {
                  employeeID: '316146c7-26a4-4065-b9bd-346d0557ea96',
                  title: 'Mr',
                  firstName: 'Mike',
                  lastName: 'Fancy',
                  dateOfBirth: '1999-01-01',
                  gender: 'M',
                  email: 'mike@starkindustries.com',
                  phoneNumber: null,
                  startDate: null,
                  nationalInsuranceNumber: null,
                  isOffPayrollWorker: false,
                  address: {
                    addressLine1: '171 Midsummer',
                    city: 'Milton Keyness',
                    county: null,
                    countryName: 'UNITED KINGDOM',
                    postCode: 'MK9 1EB',
                  },
                  payrollCalendarID: null,
                  updatedDateUTC: '2020-03-25T03:12:10Z',
                  createdDateUTC: '2020-03-25T03:12:10Z',
                  niCategory: null,
                  employeeNumber: null,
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
      tags: ['PayrollUk'],
      operationId: 'getEmployee',
      summary: 'Retrieves specific employees by using a unique employee ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeObjectSchema),
              example: {
                id: '9414291b-a8c6-08fa-b165-9b30b1e6aab5',
                providerName: '!YLT5Y',
                dateTimeUTC: '2018-04-09T05:15:18.1011141',
                httpStatusCode: 'OK',
                pagination: null,
                employee: {
                  employeeID: 'd17e008e-3381-45c0-b50c-2fab7757e503',
                  title: 'Mr.',
                  firstName: 'Edgar',
                  lastName: 'Allan Po',
                  dateOfBirth: '1985-03-24',
                  gender: 'M',
                  email: 'tester1@gmail.com',
                  phoneNumber: '0400123456',
                  nationalInsuranceNumber: 'AB123456C',
                  isOffPayrollWorker: false,
                  address: {
                    addressLine1: '171 Midsummer',
                    city: 'Milton Keyness',
                    county: null,
                    countryName: 'UNITED KINGDOM',
                    postCode: 'MK9 1EB',
                  },
                  payrollCalendarID: '216d80e6-af55-47b1-b718-9457c3f5d2fe',
                  updatedDateUTC: '2017-05-12T10:00:24Z',
                  createdDateUTC: '2017-05-12T10:00:24Z',
                  niCategories: [
                    { startDate: '2020-05-01', niCategory: 'I', workplacePostcode: 'SW1A 1AA' },
                    {
                      startDate: '2020-05-02',
                      niCategory: 'F',
                      niCategoryID: 1,
                      dateFirstEmployedAsCivilian: '2020-05-01',
                      workplacePostcode: 'SW1A 1AA',
                    },
                  ],
                  employeeNumber: '2',
                  contracts: [
                    {
                      publicKey: 'a3d71548-2800-4fb9-be6c-d496a617428c',
                      isFixedTerm: false,
                      employmentStatus: 'Employee',
                      contractType: 'PartTime',
                      startDate: '2020-05-01T00:00:00',
                      fixedTermEndDate: null,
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
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Employees/:EmployeeID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollUk'],
      operationId: 'updateEmployee',
      summary: "Updates a specific employee's detail",
      responses: {
        '200': {
          description: 'successful response',
          content: {
            'application/json': {
              schema: resolver(EmployeeObjectSchema),
              example: {
                id: '9414291b-a8c6-08fa-b165-9b30b1e6aab5',
                providerName: '!YLT5Y',
                dateTimeUTC: '2018-04-09T05:10:51.3504472',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                employee: {
                  employeeID: '07f0f9fc-cc95-46ac-9a8a-aa03779f2bde',
                  title: 'Mr',
                  firstName: 'Mike',
                  lastName: 'Johnllsbkrhwopson',
                  dateOfBirth: '1999-01-01',
                  gender: 'M',
                  email: '84044@starkindustries.com',
                  phoneNumber: '0400123456',
                  startDate: '2020-02-03',
                  nationalInsuranceNumber: null,
                  isOffPayrollWorker: false,
                  address: {
                    addressLine1: '101 Green St',
                    city: 'San Francisco',
                    county: null,
                    countryName: null,
                    postCode: '6TGR4F',
                  },
                  payrollCalendarID: '216d80e6-af55-47b1-b718-9457c3f5d2fe',
                  updatedDateUTC: '2020-03-25T17:03:50Z',
                  createdDateUTC: '2020-02-10T10:00:24Z',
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
      tags: ['PayrollUk'],
      operationId: 'createEmployment',
      summary: 'Creates employment detail for a specific employee using a unique employee ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmploymentObjectSchema),
              example: {
                id: '0160a355-1e6d-4fdc-9532-c0857feaa515',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-26T18:09:11.6235442',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                employment: {
                  payrollCalendarID: '216d80e6-af55-47b1-b718-9457c3f5d2fe',
                  startDate: '2020-04-01T00:00:00',
                  niCategories: [
                    {
                      niCategory: 'I',
                      startDate: '2020-05-01',
                      niCategoryID: 594,
                      dateFirstEmployedAsCivilian: '2020-05-01',
                      workplacePostcode: 'SW1A 1AA',
                    },
                  ],
                  employeeNumber: '123ABC',
                  contracts: [
                    {
                      publicKey: 'ddd71548-2800-4fb9-be6c-d496a617428c',
                      isFixedTerm: false,
                      employmentStatus: 'Employee',
                      contractType: 'FullTime',
                      startDate: '2020-04-01T00:00:00',
                      fixedTermEndDate: null,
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
    validator('json', EmploymentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Employees/:EmployeeID/Tax',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getEmployeeTax',
      summary: 'Retrieves tax records for a specific employee using a unique employee ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeTaxObjectSchema),
              example: {
                id: 'a8577248-393a-4e7a-8a03-b43b90800b69',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-27T00:14:41.2462046',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                employeeTax: {
                  starterType: 'New Employee with P45',
                  starterDeclaration: 'B.) This is currently their only job',
                  taxCode: '1185L',
                  w1M1: false,
                  previousTaxablePay: 2000,
                  previousTaxPaid: 200,
                  studentLoanDeduction: null,
                  hasPostGraduateLoans: false,
                  isDirector: false,
                  directorshipStartDate: null,
                  nicCalculationMethod: null,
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
  .get(
    '/Employees/:EmployeeID/ukopeningbalances',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getEmployeeOpeningBalances',
      summary: "Retrieves a specific employee's openingbalances using a unique employee ID",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeOpeningBalancesObjectSchema),
              example: {
                id: 'ab1c33de-1927-4210-bf4f-2a55965cb4a9',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-27T01:13:00.6591505',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                openingBalances: {
                  statutoryAdoptionPay: 10,
                  statutoryMaternityPay: 10,
                  statutoryPaternityPay: 10,
                  statutorySharedParentalPay: 10,
                  statutorySickPay: 10,
                  priorEmployeeNumber: '10.0',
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
    '/Employees/:EmployeeID/ukopeningbalances',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollUk'],
      operationId: 'updateEmployeeOpeningBalances',
      summary: "Updates a specific employee's opening balances",
      responses: {
        '200': {
          description: 'successful response',
          content: {
            'application/json': {
              schema: resolver(EmployeeOpeningBalancesObjectSchema),
              example: {
                id: '21953776-783c-426c-bf15-cbde997839c4',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-27T15:45:09.7078637',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                openingBalances: null,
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
  .post(
    '/Employees/:EmployeeID/ukopeningbalances',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollUk'],
      operationId: 'createEmployeeOpeningBalances',
      summary: 'Creates an opening balance for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeOpeningBalancesObjectSchema),
              example: {
                id: '0d30ef37-2fb4-4925-b563-faaee361c9cd',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-27T01:06:14.47566',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                openingBalances: null,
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
      tags: ['PayrollUk'],
      operationId: 'getEmployeeLeaves',
      summary: "Retrieves a specific employee's leave records using a unique employee ID",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeavesSchema),
              example: {
                id: 'e4d42712-4876-4b32-987d-1f62538089de',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-27T15:58:16.0929399',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leave: [
                  {
                    leaveID: '384bf62a-5884-484d-b675-a3ad9c662f8e',
                    leaveTypeID: 'ed08dffe-788e-4b24-9630-f0fa2f4d164c',
                    description: 'Vacation to Majorca',
                    startDate: '2020-02-17T00:00:00',
                    endDate: '2020-02-21T00:00:00',
                    periods: [
                      {
                        periodStartDate: '2020-02-17T00:00:00',
                        periodEndDate: '2020-02-23T00:00:00',
                        numberOfUnits: 40,
                        periodStatus: 'Approved',
                      },
                    ],
                    updatedDateUTC: '2020-02-10T10:15:53',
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
      tags: ['PayrollUk'],
      operationId: 'createEmployeeLeave',
      summary: 'Creates leave records for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveObjectSchema),
              example: {
                id: 'ef91410a-2be1-42cc-86db-e625344a82e9',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-31T04:32:57.0247198',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leave: {
                  leaveID: 'bdfedc6b-363b-4801-8ba6-9a074d400b31',
                  leaveTypeID: '1d2778ee-86ea-45c0-bbf8-1045485f6b3f',
                  description: 'Creating a Description',
                  startDate: '2020-03-24T00:00:00',
                  endDate: '2020-03-26T00:00:00',
                  periods: [
                    {
                      periodStartDate: '2020-03-23T00:00:00',
                      periodEndDate: '2020-03-29T00:00:00',
                      numberOfUnits: 24,
                      periodStatus: 'Approved',
                    },
                  ],
                  updatedDateUTC: '2020-03-31T04:32:56.9537857',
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
  .get(
    '/Employees/:EmployeeID/Leave/:LeaveID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getEmployeeLeave',
      summary: "Retrieves a specific employee's leave record using a unique employee ID",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveObjectSchema),
              example: {
                id: '6ae25805-fef3-4c9b-9e69-9ccc71a6a8da',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-27T19:58:03.8455417',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leave: {
                  leaveID: '384bf62a-5884-484d-b675-a3ad9c662f8e',
                  leaveTypeID: 'ed08dffe-788e-4b24-9630-f0fa2f4d164c',
                  description: 'Vacation to Majorca',
                  startDate: '2020-02-17T00:00:00',
                  endDate: '2020-02-21T00:00:00',
                  periods: [
                    {
                      periodStartDate: '2020-02-17T00:00:00',
                      periodEndDate: '2020-02-23T00:00:00',
                      numberOfUnits: 40,
                      periodStatus: 'Approved',
                    },
                  ],
                  updatedDateUTC: '2020-02-10T10:15:53',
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
  .put(
    '/Employees/:EmployeeID/Leave/:LeaveID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollUk'],
      operationId: 'updateEmployeeLeave',
      summary: "Updates a specific employee's leave records",
      responses: {
        '200': {
          description: 'successful response',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveObjectSchema),
              example: {
                id: 'ea115d89-61a0-4a2d-ad77-e3c63a2b401f',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-17T18:18:30.5118218',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leave: {
                  leaveID: '8340b795-50c1-428e-9fda-90badf081ab4',
                  leaveTypeID: 'ed08dffe-788e-4b24-9630-f0fa2f4d164c',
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
                  updatedDateUTC: '2020-04-17T18:18:30.614537',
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
      tags: ['PayrollUk'],
      operationId: 'deleteEmployeeLeave',
      summary: "Deletes a specific employee's leave record",
      responses: {
        '200': {
          description: 'successful response',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveObjectSchema),
              example: {
                id: 'b0ab87f6-bbca-4c81-b616-c545592f6988',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-31T04:11:42.422139',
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
      tags: ['PayrollUk'],
      operationId: 'getEmployeeLeaveBalances',
      summary: "Retrieves a specific employee's leave balances using a unique employee ID",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveBalancesSchema),
              example: {
                id: 'a9b96d49-fc15-4e25-8b62-818462ea6dbd',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-31T04:45:06.125346',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 2 },
                problem: null,
                leaveBalances: [
                  {
                    name: 'Holiday',
                    leaveTypeID: 'ed08dffe-788e-4b24-9630-f0fa2f4d164c',
                    balance: 32,
                    typeOfUnits: 'Hours',
                  },
                  {
                    name: 'Parental Leave',
                    leaveTypeID: '1d2778ee-86ea-45c0-bbf8-1045485f6b3f',
                    balance: -80,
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
    '/Employees/:EmployeeID/StatutoryLeaveBalance',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getEmployeeStatutoryLeaveBalances',
      summary: "Retrieves a specific employee's leave balances using a unique employee ID",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeStatutoryLeaveBalanceObjectSchema),
              example: {
                id: 'ee863df3-c394-4102-bb91-2b14de404c1c',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-31T05:03:47.418497',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leaveBalance: { leaveType: 'Sick', balanceRemaining: 1120, units: 'Hours' },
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
      'query',
      v.partial(
        v.object({
          LeaveType: v.string(),
          AsOfDate: v.pipe(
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
  .get(
    '/Employees/:EmployeeID/LeavePeriods',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getEmployeeLeavePeriods',
      summary: "Retrieves a specific employee's leave periods using a unique employee ID",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(LeavePeriodsSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-07T20:33:42.1904008',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                periods: [
                  {
                    periodStartDate: '2020-02-24T00:00:00',
                    periodEndDate: '2020-03-01T00:00:00',
                    numberOfUnits: 40,
                    periodStatus: null,
                  },
                  {
                    periodStartDate: '2020-03-02T00:00:00',
                    periodEndDate: '2020-03-08T00:00:00',
                    numberOfUnits: 32,
                    periodStatus: null,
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
          v.metadata({ examples: ['00000000-0000-0000-0000-000000000000'] }),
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
  .get(
    '/Employees/:EmployeeID/LeaveTypes',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getEmployeeLeaveTypes',
      summary: "Retrieves a specific employee's leave types using a unique employee ID",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveTypesSchema),
              example: {
                id: 'd86959c6-94f5-437a-9367-581cb145fc4f',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-27T16:25:56.2931034',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leaveTypes: [
                  {
                    leaveTypeID: 'ed08dffe-788e-4b24-9630-f0fa2f4d164c',
                    scheduleOfAccrual: 'OnAnniversaryDate',
                    hoursAccruedAnnually: 200,
                    maximumToAccrue: 0,
                    openingBalance: 72,
                    rateAccruedHourly: 0,
                    scheduleOfAccrualDate: null,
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
      tags: ['PayrollUk'],
      operationId: 'createEmployeeLeaveType',
      summary: 'Creates employee leave type records',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeeLeaveTypeObjectSchema),
              example: {
                id: '3245e4c9-1ec5-4f3e-b659-fdb722733060',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-20T20:24:25.8151387',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leaveType: {
                  leaveTypeID: '4918f233-bd31-43f9-9633-bcc6de1178f2',
                  scheduleOfAccrual: 'BeginningOfCalendarYear',
                  hoursAccruedAnnually: 10,
                  maximumToAccrue: 0,
                  openingBalance: 0,
                  rateAccruedHourly: 0,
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
      tags: ['PayrollUk'],
      operationId: 'getEmployeePaymentMethod',
      summary: "Retrieves a specific employee's payment method using a unique employee ID",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(PaymentMethodObjectSchema),
              example: {
                id: '33c27fe9-de53-4114-8455-a6392add88b8',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-13T18:22:18.9003328',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                paymentMethod: {
                  paymentMethod: 'Electronically',
                  bankAccounts: [
                    {
                      accountName: 'Oliver Furniss - Santander',
                      accountNumber: '12345678',
                      sortCode: '111111',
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
      tags: ['PayrollUk'],
      operationId: 'createEmployeePaymentMethod',
      summary: 'Creates an employee payment method',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(PaymentMethodObjectSchema),
              example: {
                id: '6c5eab91-8f3c-4569-a5ce-ab4eec112d35',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-13T18:48:16.6038123',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                paymentMethod: {
                  paymentMethod: 'Electronically',
                  bankAccounts: [
                    { accountName: 'Sid BofA', accountNumber: '24987654', sortCode: '287654' },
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
      tags: ['PayrollUk'],
      operationId: 'getEmployeePayTemplate',
      summary: 'Retrieves a specific employee pay templates using a unique employee ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeePayTemplateObjectSchema),
              example: {
                id: '3138be2b-96d9-44d0-a01e-80fd527555c8',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-17T15:10:54.4464048',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 0, itemCount: 0 },
                problem: null,
                payTemplate: {
                  employeeID: 'aad6b292-7b94-408b-93f6-e489867e3fb0',
                  earningTemplates: [
                    {
                      payTemplateEarningID: '4e2a0753-56b9-423d-8068-624473bd1c00',
                      ratePerUnit: 25,
                      numberOfUnits: 10,
                      fixedAmount: null,
                      earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                      name: 'Regular Hours',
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
    '/Employees/:EmployeeID/PayTemplates/earnings',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollUk'],
      operationId: 'createEmployeeEarningsTemplate',
      summary: 'Creates an earnings template records for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: { 'application/json': { schema: resolver(EarningsTemplateObjectSchema) } },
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
    '/Employees/:EmployeeID/PayTemplates/earnings/:PayTemplateEarningID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollUk'],
      operationId: 'updateEmployeeEarningsTemplate',
      summary: "Updates a specific employee's earnings template records",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EarningsTemplateObjectSchema),
              example: {
                id: '39603f09-e06f-4cd4-8291-e3ad1df8b35b',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-17T15:52:35.0247503',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                earningTemplate: {
                  payTemplateEarningID: '4e2a0753-56b9-423d-8068-624473bd1c00',
                  ratePerUnit: 30,
                  numberOfUnits: 4,
                  fixedAmount: null,
                  earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                  name: 'Regular Hours',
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
    '/Employees/:EmployeeID/PayTemplates/earnings/:PayTemplateEarningID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollUk'],
      operationId: 'deleteEmployeeEarningsTemplate',
      summary: "Deletes a specific employee's earnings template record",
      responses: { '200': { description: 'deletion successful' } },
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
    '/Employees/:EmployeeID/paytemplateearnings',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollUk'],
      operationId: 'createMultipleEmployeeEarningsTemplate',
      summary:
        'Creates multiple earnings template records for a specific employee using a unique employee ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EmployeePayTemplatesSchema),
              example: {
                id: '1c08b529-0827-4e91-a6a1-c479765aa65f',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-17T16:56:35.6264368',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                earningTemplates: [
                  {
                    payTemplateEarningID: '6b32533d-1111-4a92-ac52-7641315a1719',
                    ratePerUnit: 20,
                    numberOfUnits: 8,
                    fixedAmount: null,
                    earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                    name: 'Regular Hours',
                  },
                  {
                    payTemplateEarningID: 'b8b16366-6a60-4b72-97c1-57af555da375',
                    ratePerUnit: 20,
                    numberOfUnits: 8,
                    fixedAmount: null,
                    earningsRateID: '973365f3-66b2-4c33-8ae6-14b75f78f68b',
                    name: 'Overtime Hours',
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
      tags: ['PayrollUk'],
      operationId: 'getEmployeeSalaryAndWages',
      summary: "Retrieves a specific employee's salary and wages by using a unique employee ID",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(SalaryAndWagesSchema),
              example: {
                id: '56273e64-dff0-4542-96f3-54ad3ac27431',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-10T22:47:38.8995493',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 1 },
                problem: null,
                salaryAndWages: [
                  {
                    salaryAndWagesID: '49c33012-c1ac-456c-91fd-cb7e6db6f5fe',
                    earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                    numberOfUnitsPerWeek: 40,
                    ratePerUnit: null,
                    numberOfUnitsPerDay: null,
                    daysPerWeek: null,
                    effectiveFrom: '2020-04-01T00:00:00',
                    annualSalary: 25000,
                    status: 'Active',
                    paymentType: 'Salary',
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
      tags: ['PayrollUk'],
      operationId: 'createEmployeeSalaryAndWage',
      summary: 'Creates a salary and wage record for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(SalaryAndWageObjectSchema),
              example: {
                id: 'a15f15ec-a8ed-420b-82f6-1546a9bf6d57',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-10T23:46:35.2234544',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                salaryAndWages: {
                  salaryAndWagesID: '1477fc72-b38d-4c0e-a46e-8657f0f32340',
                  earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                  numberOfUnitsPerWeek: 2,
                  ratePerUnit: null,
                  numberOfUnitsPerDay: 2,
                  daysPerWeek: null,
                  effectiveFrom: '2020-05-01T00:00:00',
                  annualSalary: 100,
                  status: 'Pending',
                  paymentType: 'Salary',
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
      tags: ['PayrollUk'],
      operationId: 'getEmployeeSalaryAndWage',
      summary:
        'Retrieves a specific salary and wages record for a specific employee using a unique salary and wage id',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(SalaryAndWagesSchema),
              example: {
                id: 'cd4f35e7-5062-494a-96c4-f81e9083b0b9',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-10T23:21:48.6291438',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                salaryAndWages: [
                  {
                    salaryAndWagesID: '49c33012-c1ac-456c-91fd-cb7e6db6f5fe',
                    earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                    numberOfUnitsPerWeek: 40,
                    ratePerUnit: null,
                    numberOfUnitsPerDay: null,
                    daysPerWeek: null,
                    effectiveFrom: '2020-04-01T00:00:00',
                    annualSalary: 25000,
                    status: 'Active',
                    paymentType: 'Salary',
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
      tags: ['PayrollUk'],
      operationId: 'updateEmployeeSalaryAndWage',
      summary: 'Updates salary and wages record for a specific employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(SalaryAndWageObjectSchema),
              example: {
                id: 'd12a31ee-e094-4e67-9092-0d5e1d7569a6',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-13T16:39:11.7310047',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                salaryAndWages: {
                  salaryAndWagesID: 'e9c7f567-b0a0-483c-b45f-d072e399352b',
                  earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                  numberOfUnitsPerWeek: 3,
                  ratePerUnit: null,
                  numberOfUnitsPerDay: null,
                  daysPerWeek: null,
                  effectiveFrom: '2020-05-15T00:00:00',
                  annualSalary: 101,
                  status: 'Pending',
                  paymentType: 'Salary',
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
      tags: ['PayrollUk'],
      operationId: 'deleteEmployeeSalaryAndWage',
      summary: 'Deletes a salary and wages record for a specific employee',
      responses: { '200': { description: 'deletion successful' } },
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
