import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { StatutoryDeductionsSchema, StatutoryDeductionObjectSchema } from '../components'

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

export const statutoryDeductionsHandler = new Hono()
  .get(
    '/StatutoryDeductions',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getStatutoryDeductions',
      summary: 'Retrieves statutory deductions',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatutoryDeductionsSchema)),
              example: {
                id: 'e3731829-9801-4809-a1a1-bbe40cd18b7e',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T23:46:21.0212854',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 8 },
                problem: null,
                statutoryDeductions: [
                  {
                    id: 'e3731829-9801-4809-a1a1-bbe40cd18b7e',
                    name: 'Child Support',
                    liabilityAccountId: 'fa5cdc43-643b-4ad8-b4ac-3ffe0d0f4488',
                    statutoryDeductionCategory: 'ChildSupport',
                    currentRecord: true,
                  },
                  {
                    id: '00000000-0000-0000-0000-000000000000',
                    name: 'Student Loan',
                    liabilityAccountId: 'fa5cdc43-643b-4ad8-b4ac-3ffe0d0f4488',
                    statutoryDeductionCategory: 'StudentLoan',
                    currentRecord: true,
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
  .get(
    '/StatutoryDeductions/:id',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getStatutoryDeduction',
      summary: 'Retrieves a specific statutory deduction by using a unique statutory deductions id',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatutoryDeductionObjectSchema)),
              example: {
                id: 'e3731829-9801-4809-a1a1-bbe40cd18b7e',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T00:01:57.6562992',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                statutoryDeduction: {
                  id: 'e3731829-9801-4809-a1a1-bbe40cd18b7e',
                  name: 'Child Support',
                  liabilityAccountId: 'fa5cdc43-643b-4ad8-b4ac-3ffe0d0f4488',
                  statutoryDeductionCategory: 'ChildSupport',
                  currentRecord: true,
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
