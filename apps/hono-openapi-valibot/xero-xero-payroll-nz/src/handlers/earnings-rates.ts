import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      tags: ['PayrollNz'],
      operationId: 'getEarningsRates',
      summary: 'Retrieves earnings rates',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EarningsRatesSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T18:25:57.0647738',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 15 },
                problem: null,
                earningsRates: [
                  {
                    earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                    name: 'Ordinary Time',
                    earningsType: 'RegularEarnings',
                    rateType: 'RatePerUnit',
                    typeOfUnits: 'hours',
                    currentRecord: true,
                    expenseAccountID: '1c91e520-a12b-45cc-8194-99950858e5bf',
                    fixedAmount: null,
                    ratePerUnit: null,
                    multipleOfOrdinaryEarningsRate: null,
                  },
                  {
                    earningsRateID: '31407b3e-0967-4ae0-a7f1-3df4e6481a2e',
                    name: 'ACC (First Week)',
                    earningsType: 'OtherGrossEarnings',
                    rateType: 'MultipleOfOrdinaryEarningsRate',
                    typeOfUnits: 'hours',
                    currentRecord: true,
                    expenseAccountID: '1c91e520-a12b-45cc-8194-99950858e5bf',
                    fixedAmount: null,
                    ratePerUnit: null,
                    multipleOfOrdinaryEarningsRate: 0.8,
                  },
                  {
                    earningsRateID: '6e5a4cf2-aa38-4558-a46e-f6998dad239b',
                    name: 'Directors Fees',
                    earningsType: 'WithholdingIncome',
                    rateType: 'FixedAmount',
                    typeOfUnits: null,
                    currentRecord: true,
                    expenseAccountID: '1c91e520-a12b-45cc-8194-99950858e5bf',
                    fixedAmount: 1000,
                    ratePerUnit: null,
                    multipleOfOrdinaryEarningsRate: null,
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
    '/EarningsRates',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollNz'],
      operationId: 'createEarningsRate',
      summary: 'Creates a new earnings rate',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EarningsRateObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T18:25:57.8141393',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                earningsRate: {
                  earningsRateID: '4369b0ef-a64d-42e1-bb6d-f2fc984de133',
                  name: 'My Earnings Rate',
                  earningsType: 'RegularEarnings',
                  rateType: 'RatePerUnit',
                  typeOfUnits: 'hours',
                  currentRecord: true,
                  expenseAccountID: 'e4eb36f6-97e3-4427-a394-dd4e1b355c2e',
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
          content: { 'application/json': { schema: resolver(ProblemSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', EarningsRateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/EarningsRates/:EarningsRateID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getEarningsRate',
      summary: 'Retrieves a specific earnings rates by using a unique earnings rate id',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(EarningsRateObjectSchema),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T18:25:57.8191994',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                earningsRate: {
                  earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                  name: 'Ordinary Time',
                  earningsType: 'RegularEarnings',
                  rateType: 'RatePerUnit',
                  typeOfUnits: 'hours',
                  currentRecord: true,
                  expenseAccountID: '1c91e520-a12b-45cc-8194-99950858e5bf',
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
      v.object({
        EarningsRateID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
