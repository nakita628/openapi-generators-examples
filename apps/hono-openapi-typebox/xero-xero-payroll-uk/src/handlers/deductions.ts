import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProblemSchema,
  DeductionsSchema,
  DeductionObjectSchema,
  DeductionSchema,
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

export const deductionsHandler = new Hono()
  .get(
    '/Deductions',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getDeductions',
      summary: 'Retrieves deductions',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeductionsSchema)),
              example: {
                id: '846b81f3-7192-4a78-a05c-ae5d2c402546',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-20T20:57:39.6123797',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 2 },
                problem: null,
                deductions: [
                  {
                    deductionId: '7c736d59-a624-4584-920b-e9910d2887a0',
                    deductionName: 'Mind The Gap Pensions (NPA)',
                    deductionCategory: 'StakeholderPension',
                    liabilityAccountId: 'd659ebbf-0760-4e07-a1fb-8de6b9ecdff9',
                    currentRecord: true,
                    standardAmount: null,
                    reducesSuperLiability: null,
                    reducesTaxLiability: null,
                    calculationType: 'PercentageOfGross',
                    percentage: 5,
                    subjectToNIC: null,
                    subjectToTax: null,
                    isReducedByBasicRate: null,
                    applyToPensionCalculations: null,
                    isCalculatingOnQualifyingEarnings: null,
                    isPension: null,
                  },
                  {
                    deductionId: '49f301d4-2746-43a6-ba4a-e7001b5b83fc',
                    deductionName: 'Post-Tax Pension',
                    deductionCategory: 'StakeholderPensionPostTax',
                    liabilityAccountId: 'd659ebbf-0760-4e07-a1fb-8de6b9ecdff9',
                    currentRecord: true,
                    standardAmount: null,
                    reducesSuperLiability: null,
                    reducesTaxLiability: null,
                    calculationType: 'PercentageOfGross',
                    percentage: 0,
                    subjectToNIC: null,
                    subjectToTax: null,
                    isReducedByBasicRate: null,
                    applyToPensionCalculations: false,
                    isCalculatingOnQualifyingEarnings: null,
                    isPension: true,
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
    '/Deductions',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollUk'],
      operationId: 'createDeduction',
      summary: 'Creates a new deduction',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeductionObjectSchema)),
              example: {
                id: '26cf94f5-6b62-4f76-8e89-44e4d0062566',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-20T23:03:00.7012103',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                deduction: {
                  deductionId: 'b3695b29-750f-4957-98b4-678e4a529043',
                  deductionName: 'My new deduction',
                  deductionCategory: 'SalarySacrifice',
                  liabilityAccountId: 'e0faa299-ca0d-4b0a-9e32-0dfabdf9179a',
                  currentRecord: true,
                  standardAmount: null,
                  reducesSuperLiability: null,
                  reducesTaxLiability: null,
                  calculationType: 'FixedAmount',
                  percentage: null,
                  subjectToNIC: null,
                  subjectToTax: null,
                  isReducedByBasicRate: null,
                  applyToPensionCalculations: null,
                  isCalculatingOnQualifyingEarnings: null,
                  isPension: null,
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
    validator('json', toStandardSchemaV1(DeductionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Deductions/:deductionId',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getDeduction',
      summary: 'Retrieves a specific deduction by using a unique deduction ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeductionObjectSchema)),
              example: {
                id: 'addf44c5-5a3b-4d25-a61c-4e9e85cb27b3',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-20T22:42:54.5394384',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                deduction: {
                  deductionId: '7c736d59-a624-4584-920b-e9910d2887a0',
                  deductionName: 'Mind The Gap Pensions (NPA)',
                  deductionCategory: 'StakeholderPension',
                  liabilityAccountId: 'd659ebbf-0760-4e07-a1fb-8de6b9ecdff9',
                  currentRecord: true,
                  standardAmount: null,
                  reducesSuperLiability: null,
                  reducesTaxLiability: null,
                  calculationType: 'PercentageOfGross',
                  percentage: 5,
                  subjectToNIC: null,
                  subjectToTax: null,
                  isReducedByBasicRate: null,
                  applyToPensionCalculations: null,
                  isCalculatingOnQualifyingEarnings: null,
                  isPension: null,
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ deductionId: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
