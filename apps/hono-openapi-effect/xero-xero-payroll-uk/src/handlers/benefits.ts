import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ProblemSchema, BenefitsSchema, BenefitObjectSchema, BenefitSchema } from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(BenefitsSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(BenefitObjectSchema)),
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
    validator('json', Schema.toStandardSchemaV1(BenefitSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(BenefitObjectSchema)),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
