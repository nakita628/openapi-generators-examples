import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProblemSchema, BenefitsSchema, BenefitObjectSchema, BenefitSchema } from '../components'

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

export const benefitsHandler = new Hono()
  .get(
    '/Benefits',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getBenefits',
      summary: 'Retrieves employee benefits',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BenefitsSchema)),
              example: {
                id: '079865dc-f3df-4783-98a9-67db747ab82c',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-15T18:45:03.617089',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 1 },
                problem: null,
                benefits: [
                  {
                    id: '17ee7e28-9f4c-4675-9590-cc0547c9f7ac',
                    name: 'Mind The Gap Pensions',
                    category: 'StakeholderPension',
                    liabilityAccountId: 'd659ebbf-0760-4e07-a1fb-8de6b9ecdff9',
                    expenseAccountId: 'edda7154-dfc8-4486-a82b-e5e955408eaa',
                    standardAmount: null,
                    percentage: 3,
                    calculationType: 'PercentageOfGross',
                    currentRecord: true,
                    showBalanceToEmployee: false,
                    subjectToNIC: null,
                    subjectToPension: null,
                    subjectToTax: null,
                    isCalculatingOnQualifyingEarnings: null,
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
    '/Benefits',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollUk'],
      operationId: 'createBenefit',
      summary: 'Creates a new employee benefit',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BenefitObjectSchema)),
              example: {
                id: '95352407-6477-42f1-bd9c-bab28af8b0d9',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-15T18:59:01.5812362',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                benefit: {
                  id: 'd295bf25-fb61-4f91-9b62-a9ae87633746',
                  name: 'My Big Bennie',
                  category: 'StakeholderPension',
                  liabilityAccountId: 'e0faa299-ca0d-4b0a-9e32-0dfabdf9179a',
                  expenseAccountId: '4b03500d-32fd-4616-8d70-e1e56e0519c6',
                  standardAmount: null,
                  percentage: 25,
                  calculationType: 'PercentageOfGross',
                  currentRecord: true,
                  showBalanceToEmployee: true,
                  subjectToNIC: null,
                  subjectToPension: null,
                  subjectToTax: null,
                  isCalculatingOnQualifyingEarnings: null,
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
    validator('json', toStandardSchemaV1(BenefitSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Benefits/:id',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getBenefit',
      summary: 'Retrieves a specific benefit by using a unique benefit ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BenefitObjectSchema)),
              example: {
                id: 'e7959d7b-370d-47e5-bb15-4b68f136ddae',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-15T18:45:04.5134277',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                benefit: {
                  id: '17ee7e28-9f4c-4675-9590-cc0547c9f7ac',
                  name: 'Mind The Gap Pensions',
                  category: 'StakeholderPension',
                  liabilityAccountId: 'd659ebbf-0760-4e07-a1fb-8de6b9ecdff9',
                  expenseAccountId: 'edda7154-dfc8-4486-a82b-e5e955408eaa',
                  standardAmount: null,
                  percentage: 3,
                  calculationType: 'PercentageOfGross',
                  currentRecord: true,
                  showBalanceToEmployee: false,
                  subjectToNIC: null,
                  subjectToPension: null,
                  subjectToTax: null,
                  isCalculatingOnQualifyingEarnings: null,
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
