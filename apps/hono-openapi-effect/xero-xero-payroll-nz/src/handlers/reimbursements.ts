import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ProblemSchema,
  ReimbursementsSchema,
  ReimbursementObjectSchema,
  ReimbursementSchema,
} from '../components'

export const reimbursementsHandler = new Hono()
  .get(
    '/Reimbursements',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getReimbursements',
      summary: 'Retrieves reimbursements',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReimbursementsSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T21:59:44.5592312',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 3 },
                problem: null,
                reimbursements: [
                  {
                    reimbursementID: 'ddf9b572-5861-4f97-a109-9d612df52242',
                    name: 'Mileage',
                    accountID: '36d33c5d-7dea-4911-9ed0-7fccc16f2b5f',
                    currentRecord: true,
                    standardAmount: null,
                    standardTypeOfUnits: 'km',
                    standardRatePerUnit: 0.79,
                    reimbursementCategory: 'NoGST',
                    calculationType: 'RatePerUnit',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Reimbursements',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollNz'],
      operationId: 'createReimbursement',
      summary: 'Creates a new reimbursement',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReimbursementObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T23:25:30.5238274',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                reimbursement: {
                  reimbursementID: 'c7a8e7fd-b4f1-4f7b-9256-1b3edaa72de7',
                  name: 'My new Reimburse',
                  accountID: 'fa5cdc43-643b-4ad8-b4ac-3ffe0d0f4488',
                  currentRecord: true,
                  standardAmount: null,
                  standardTypeOfUnits: null,
                  standardRatePerUnit: null,
                  reimbursementCategory: 'GSTInclusive',
                  calculationType: 'FixedAmount',
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)) },
          },
        },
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
    validator('json', Schema.toStandardSchemaV1(ReimbursementSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Reimbursements/:ReimbursementID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getReimbursement',
      summary: 'Retrieves a specific reimbursement by using a unique reimbursement ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReimbursementObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T21:59:46.5643076',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                reimbursement: {
                  reimbursementID: '0d4e5476-1147-4a2c-9db4-ab6a15f81f1d',
                  name: 'GST',
                  accountID: null,
                  currentRecord: true,
                  standardAmount: null,
                  standardTypeOfUnits: null,
                  standardRatePerUnit: null,
                  reimbursementCategory: 'GST',
                  calculationType: null,
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ReimbursementID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
