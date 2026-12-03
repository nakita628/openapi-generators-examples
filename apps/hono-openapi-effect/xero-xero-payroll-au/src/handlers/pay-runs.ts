import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { PayRunsSchema, PayRunSchema, APIExceptionSchema } from '../components'

export const payRunsHandler = new Hono()
  .get(
    '/PayRuns',
    describeRoute({
      security: [{ OAuth2: ['payroll.payruns', 'payroll.payruns.read'] }],
      tags: ['PayrollAu'],
      operationId: 'getPayRuns',
      summary: 'Retrieves pay runs',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayRunsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573611063074)/',
                PayRuns: [
                  {
                    PayRunID: '5de420bb-4ad2-405c-beb1-2610bcc2144e',
                    PayrollCalendarID: '78bb86b9-e1ea-47ac-b75d-f087a81931de',
                    PayRunPeriodStartDate: '/Date(1572566400000+0000)/',
                    PayRunPeriodEndDate: '/Date(1573084800000+0000)/',
                    PaymentDate: '/Date(1573171200000+0000)/',
                    Wages: 200,
                    Deductions: 33,
                    Tax: 78,
                    Super: 0,
                    Reimbursement: 22,
                    NetPay: 89,
                    PayRunStatus: 'POSTED',
                    UpdatedDateUTC: '/Date(1573610970000+0000)/',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'if-modified-since': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/PayRuns',
    describeRoute({
      security: [{ OAuth2: ['payroll.payruns'] }],
      tags: ['PayrollAu'],
      summary: 'Creates a pay run',
      operationId: 'createPayRun',
      responses: {
        '200': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayRunsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573685818311)/',
                PayRuns: [
                  {
                    PayRunID: 'd1348fab-f47a-4697-beea-922ee262407a',
                    PayrollCalendarID: '78bb86b9-e1ea-47ac-b75d-f087a81931de',
                    PayRunPeriodStartDate: '/Date(1572566400000+0000)/',
                    PayRunPeriodEndDate: '/Date(1573084800000+0000)/',
                    PaymentDate: '/Date(1573171200000+0000)/',
                    PayRunStatus: 'DRAFT',
                    UpdatedDateUTC: '/Date(1573685818311+0000)/',
                  },
                ],
              },
            },
          },
        },
        '400': { description: 'invalid input, object invalid - TODO' },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(PayRunSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PayRuns/:PayRunID',
    describeRoute({
      security: [{ OAuth2: ['payroll.payruns', 'payroll.payruns.read'] }],
      tags: ['PayrollAu'],
      summary: 'Retrieves a pay run by using a unique pay run id',
      operationId: 'getPayRun',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayRunsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573692531699)/',
                PayRuns: [
                  {
                    PayRunID: '21d6317b-5319-4b3d-8d78-48904db6b665',
                    PayrollCalendarID: '78bb86b9-e1ea-47ac-b75d-f087a81931de',
                    PayRunPeriodStartDate: '/Date(1572566400000+0000)/',
                    PayRunPeriodEndDate: '/Date(1573084800000+0000)/',
                    PaymentDate: '/Date(1573171200000+0000)/',
                    Wages: 205.4,
                    Deductions: 37,
                    Tax: 0,
                    Super: 0,
                    Reimbursement: 77,
                    NetPay: 168.4,
                    PayRunStatus: 'POSTED',
                    UpdatedDateUTC: '/Date(1573692155000+0000)/',
                    Payslips: [
                      {
                        EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                        PayslipID: 'c81e8bcc-56b0-4740-b46b-767753a6ee45',
                        FirstName: 'Albus',
                        LastName: 'Dumbledore',
                        EmployeeGroup: 'foo',
                        Wages: 5.4,
                        Deductions: 4,
                        Tax: 0,
                        Super: 0,
                        Reimbursements: 55,
                        NetPay: 1.4,
                        UpdatedDateUTC: '/Date(1573692155000+0000)/',
                      },
                      {
                        EmployeeID: '7aa04979-ded5-44d9-b09a-793749425844',
                        PayslipID: '76b9cb4e-d024-47cf-b09a-4c9cea2870f1',
                        FirstName: 'John',
                        LastName: 'Smith',
                        Wages: 200,
                        Deductions: 33,
                        Tax: 0,
                        Super: 0,
                        Reimbursements: 22,
                        NetPay: 167,
                        UpdatedDateUTC: '/Date(1573692155000+0000)/',
                      },
                    ],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PayRunID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/PayRuns/:PayRunID',
    describeRoute({
      security: [{ OAuth2: ['payroll.payruns'] }],
      tags: ['PayrollAu'],
      summary: 'Updates a pay run',
      operationId: 'updatePayRun',
      description: 'Update properties on a single PayRun',
      responses: {
        '200': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayRunsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573693093680)/',
                PayRuns: [
                  {
                    PayRunID: 'f8fcda54-643f-4406-902a-d7b020d0a036',
                    PayrollCalendarID: '78bb86b9-e1ea-47ac-b75d-f087a81931de',
                    PayRunPeriodStartDate: '/Date(1572566400000+0000)/',
                    PayRunPeriodEndDate: '/Date(1573084800000+0000)/',
                    PaymentDate: '/Date(1573171200000+0000)/',
                    PayRunStatus: 'POSTED',
                    UpdatedDateUTC: '/Date(1573693093000+0000)/',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PayRunID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(PayRunSchema).annotate({
          jsonSchemaExamples: ['[ { "PayRunStatus": "POSTED" } ]'],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
