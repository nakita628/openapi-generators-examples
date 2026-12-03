import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProblemSchema, PayRunsSchema, PayRunObjectSchema, PayRunSchema } from '../components'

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

export const payRunsHandler = new Hono()
  .get(
    '/PayRuns',
    describeRoute({
      security: [{ OAuth2: ['payroll.payruns', 'payroll.payruns.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getPayRuns',
      summary: 'Retrieves pay runs',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayRunsSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T23:01:56.762619',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 1 },
                problem: null,
                payRuns: [
                  {
                    payRunID: '8ba9831d-38e4-43d4-808e-472a5d195bce',
                    payrollCalendarID: '9aa56064-990f-4ad3-a189-d966d8f6a030',
                    periodStartDate: '2019-06-10T00:00:00',
                    periodEndDate: '2019-06-16T00:00:00',
                    paymentDate: '2019-06-18T00:00:00',
                    totalCost: 6735.81,
                    totalPay: 4524.81,
                    payRunStatus: 'Draft',
                    payRunType: 'Scheduled',
                    calendarType: 'Weekly',
                    postedDateTime: null,
                    payslipMessage: null,
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(Type.Union([Type.Literal('Draft'), Type.Literal('Posted')])),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/PayRuns',
    describeRoute({
      security: [{ OAuth2: ['payroll.payruns'] }],
      tags: ['PayrollNz'],
      operationId: 'createPayRun',
      summary: 'Creates a pay run',
      responses: {
        '200': {
          description: 'created payrun results',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayRunObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-09-10T23:56:16.2964746',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                payRun: {
                  payRunID: '591dbf2f-786b-4814-8c61-93bebaee47f9',
                  payrollCalendarID: '9aa56064-990f-4ad3-a189-d966d8f6a030',
                  periodStartDate: '2019-06-17T00:00:00',
                  periodEndDate: '2019-06-23T00:00:00',
                  paymentDate: '2019-06-25T00:00:00',
                  totalCost: 9416.7,
                  totalPay: 6137.2,
                  payRunStatus: 'Draft',
                  payRunType: 'Scheduled',
                  calendarType: 'Weekly',
                  postedDateTime: null,
                  paySlips: [
                    {
                      paySlipID: '8b3a099c-2309-480a-a6ee-1dc4f4b2668b',
                      employeeID: '68342973-c405-4b86-b5d3-d7b877c27995',
                      lastEdited: null,
                      firstName: 'Tony',
                      lastName: 'Starkwpjgdjxdvwson',
                      totalEarnings: 3628.8,
                      grossEarnings: 3628.8,
                      totalPay: 2462.72,
                      totalEmployerTaxes: 18.9,
                      totalEmployeeTaxes: 1057.22,
                      totalDeductions: 0,
                      totalReimbursements: 0,
                      totalStatutoryDeductions: 108.86,
                      totalSuperannuation: 108.86,
                      bacsHash: null,
                      paymentMethod: 'Electronically',
                    },
                    {
                      paySlipID: '87ab8047-7066-4609-906a-5b6ee1dc1886',
                      employeeID: '1c4f0c92-03ad-43f2-a690-ee51397ece6a',
                      lastEdited: null,
                      firstName: 'GST',
                      lastName: 'Contractor',
                      totalEarnings: 480,
                      grossEarnings: 480,
                      totalPay: 456,
                      totalEmployerTaxes: 0,
                      totalEmployeeTaxes: 96,
                      totalDeductions: 0,
                      totalReimbursements: 72,
                      totalStatutoryDeductions: 0,
                      totalSuperannuation: 0,
                      bacsHash: null,
                      paymentMethod: 'Electronically',
                    },
                  ],
                  payslipMessage: null,
                  invalidPayeeIDs: null,
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PayRunSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PayRuns/:PayRunID',
    describeRoute({
      security: [{ OAuth2: ['payroll.payruns', 'payroll.payruns.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getPayRun',
      summary: 'Retrieves a specific pay run by using a unique pay run ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayRunObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T23:01:57.3773969',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                payRun: {
                  payRunID: '8ba9831d-38e4-43d4-808e-472a5d195bce',
                  payrollCalendarID: '9aa56064-990f-4ad3-a189-d966d8f6a030',
                  periodStartDate: '2019-06-10T00:00:00',
                  periodEndDate: '2019-06-16T00:00:00',
                  paymentDate: '2019-06-18T00:00:00',
                  totalCost: 6735.81,
                  totalPay: 4524.81,
                  payRunStatus: 'Draft',
                  payRunType: 'Scheduled',
                  calendarType: 'Weekly',
                  postedDateTime: null,
                  paySlips: [
                    {
                      paySlipID: '51a01760-cf9d-4ba1-bf3a-2065d4f8e073',
                      employeeID: '68342973-c405-4b86-b5d3-d7b877c27995',
                      lastEdited: '2020-08-28T21:58:08',
                      firstName: 'Tony',
                      lastName: 'Starkmzamlagmdison',
                      totalEarnings: 648,
                      grossEarnings: 648,
                      totalPay: 525,
                      totalEmployerTaxes: 3.32,
                      totalEmployeeTaxes: 103.56,
                      totalDeductions: 0,
                      totalReimbursements: 0,
                      totalStatutoryDeductions: 19.44,
                      totalSuperannuation: 19.44,
                      bacsHash: null,
                      paymentMethod: 'Electronically',
                    },
                  ],
                  payslipMessage: null,
                  invalidPayeeIDs: null,
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ PayRunID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
