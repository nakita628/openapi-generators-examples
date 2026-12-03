import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ProblemSchema,
  EarningsRatesSchema,
  EarningsRateObjectSchema,
  EarningsRateSchema,
} from '../components'

export const earningsRatesHandler = new Hono()
  .get(
    '/EarningsRates',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getEarningsRates',
      summary: 'Retrieves earnings rates',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EarningsRatesSchema)),
              example: {
                id: 'fbe7a960-fad3-4293-8de9-0fabfbea615f',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-15T15:00:05.2418623',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 13 },
                problem: null,
                earningsRates: [
                  {
                    earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                    name: 'Regular Hours',
                    earningsType: 'RegularEarnings',
                    rateType: 'RatePerUnit',
                    typeOfUnits: 'hours',
                    currentRecord: true,
                    expenseAccountID: '81da553d-c6c6-411e-95df-cc4ac8f7e1c2',
                    fixedAmount: null,
                    ratePerUnit: null,
                    multipleOfOrdinaryEarningsRate: null,
                  },
                  {
                    earningsRateID: '973365f3-66b2-4c33-8ae6-14b75f78f68b',
                    name: 'Overtime Hours',
                    earningsType: 'OvertimeEarnings',
                    rateType: 'MultipleOfOrdinaryEarningsRate',
                    typeOfUnits: null,
                    currentRecord: true,
                    expenseAccountID: '81da553d-c6c6-411e-95df-cc4ac8f7e1c2',
                    fixedAmount: null,
                    ratePerUnit: null,
                    multipleOfOrdinaryEarningsRate: 1.5,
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
    '/EarningsRates',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollUk'],
      operationId: 'createEarningsRate',
      summary: 'Creates a new earnings rate',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EarningsRateObjectSchema)),
              example: {
                id: 'cc5341dd-c652-47f0-b8a3-67a22617ca7b',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-15T18:12:04.6341065',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                earningsRate: {
                  earningsRateID: 'fcf811a8-3843-4e87-8431-c62e83158aef',
                  name: 'My Earnings Rate',
                  earningsType: 'RegularEarnings',
                  rateType: 'RatePerUnit',
                  typeOfUnits: 'hours',
                  currentRecord: true,
                  expenseAccountID: '4b03500d-32fd-4616-8d70-e1e56e0519c6',
                  fixedAmount: null,
                  ratePerUnit: null,
                  multipleOfOrdinaryEarningsRate: null,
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
    validator('json', Schema.toStandardSchemaV1(EarningsRateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/EarningsRates/:EarningsRateID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getEarningsRate',
      summary: 'Retrieves a specific earnings rates by using a unique earnings rate id',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EarningsRateObjectSchema)),
              example: {
                id: '85375ff5-6ccf-4d8c-a976-0531c94597de',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-15T16:54:51.8240698',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                earningsRate: {
                  earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                  name: 'Regular Hours',
                  earningsType: 'RegularEarnings',
                  rateType: 'RatePerUnit',
                  typeOfUnits: 'hours',
                  currentRecord: true,
                  expenseAccountID: '81da553d-c6c6-411e-95df-cc4ac8f7e1c2',
                  fixedAmount: null,
                  ratePerUnit: null,
                  multipleOfOrdinaryEarningsRate: null,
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
        Schema.Struct({ EarningsRateID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
