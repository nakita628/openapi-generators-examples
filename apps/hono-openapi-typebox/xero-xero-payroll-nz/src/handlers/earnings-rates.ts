import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProblemSchema,
  EarningsRatesSchema,
  EarningsRateObjectSchema,
  EarningsRateSchema,
} from '../components'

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
              schema: resolver(toStandardSchemaV1(EarningsRatesSchema)),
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
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(EarningsRateObjectSchema)),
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
    validator('json', toStandardSchemaV1(EarningsRateSchema)),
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
              schema: resolver(toStandardSchemaV1(EarningsRateObjectSchema)),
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
      toStandardSchemaV1(Type.Object({ EarningsRateID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
