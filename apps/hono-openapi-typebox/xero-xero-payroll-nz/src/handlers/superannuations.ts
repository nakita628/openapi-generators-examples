import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProblemSchema,
  SuperannuationsSchema,
  SuperannuationObjectSchema,
  BenefitSchema,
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

export const superannuationsHandler = new Hono()
  .get(
    '/Superannuations',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getSuperannuations',
      summary: 'Retrieves superannuations',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SuperannuationsSchema)),
              example: {
                id: '563273ea-0dae-4f82-86a4-e0db77c008ea',
                providerName: 'provider-name',
                dateTimeUTC: '2020-09-14T22:35:14.6806088',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 2 },
                problem: null,
                benefits: [
                  {
                    id: '563273ea-0dae-4f82-86a4-e0db77c008ea',
                    name: 'KiwiSaver',
                    category: 'KiwiSaver',
                    liabilityAccountId: 'fa5cdc43-643b-4ad8-b4ac-3ffe0d0f4488',
                    expenseAccountId: 'b343c3b0-5941-4166-82b4-dd926622e0e2',
                    standardAmount: 5,
                    percentage: 3,
                    calculationTypeNZ: 'PercentageOfTaxableEarnings',
                    currentRecord: true,
                    companyMax: 2,
                  },
                  {
                    id: '00000000-0000-0000-0000-000000000000',
                    name: 'SidSaver',
                    category: 'Other',
                    liabilityAccountId: '568f2e9a-0870-46cc-8678-f83f132ed4e3',
                    expenseAccountId: 'e4eb36f6-97e3-4427-a394-dd4e1b355c2e',
                    standardAmount: 10,
                    percentage: 4,
                    calculationTypeNZ: 'FixedAmount',
                    currentRecord: true,
                    companyMax: 4,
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
    '/Superannuations',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollNz'],
      operationId: 'createSuperannuation',
      summary: 'Creates a new superannuation',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SuperannuationObjectSchema)),
              example: {
                id: '8905a754-7ce8-40e2-9fa5-f819deb7adce',
                providerName: 'provider-name',
                dateTimeUTC: '2020-09-11T00:36:31.7680431',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                benefit: {
                  id: '8905a754-7ce8-40e2-9fa5-f819deb7adce',
                  name: 'SidSaver',
                  category: 'Other',
                  liabilityAccountId: '568f2e9a-0870-46cc-8678-f83f132ed4e3',
                  expenseAccountId: 'e4eb36f6-97e3-4427-a394-dd4e1b355c2e',
                  standardAmount: 10,
                  percentage: null,
                  calculationTypeNZ: 'FixedAmount',
                  currentRecord: true,
                  companyMax: null,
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
    '/Superannuations/:SuperannuationID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getSuperannuation',
      summary: 'Retrieves a specific superannuation using a unique superannuation ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SuperannuationObjectSchema)),
              example: {
                id: '563273ea-0dae-4f82-86a4-e0db77c008ea',
                providerName: 'provider-name',
                dateTimeUTC: '2020-09-11T00:36:29.5745157',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                benefit: {
                  id: '563273ea-0dae-4f82-86a4-e0db77c008ea',
                  name: 'KiwiSaver',
                  category: 'KiwiSaver',
                  liabilityAccountId: 'fa5cdc43-643b-4ad8-b4ac-3ffe0d0f4488',
                  expenseAccountId: 'b343c3b0-5941-4166-82b4-dd926622e0e2',
                  standardAmount: null,
                  percentage: 3,
                  calculationTypeNZ: 'PercentageOfTaxableEarnings',
                  currentRecord: true,
                  companyMax: null,
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ SuperannuationID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
