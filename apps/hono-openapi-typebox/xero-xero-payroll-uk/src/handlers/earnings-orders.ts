import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EarningsOrdersSchema, EarningsOrderObjectSchema } from '../components'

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

export const earningsOrdersHandler = new Hono()
  .get(
    '/EarningsOrders',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getEarningsOrders',
      summary: 'Retrieves earnings orders',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EarningsOrdersSchema)),
              example: {
                id: '5bf85b65-c2de-4632-8e5e-cc0ab3d18ff0',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-20T23:21:36.0480051',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 8 },
                problem: null,
                statutoryDeductions: [
                  {
                    id: 'd00d0128-500b-4685-8332-8fc8743a395c',
                    name: 'AEO (maintenance)',
                    liabilityAccountId: '921237ae-76ff-4f4c-bf70-5c3c177b149d',
                    statutoryDeductionCategory: 'PriorityOrder',
                    currentRecord: true,
                  },
                  {
                    id: 'f7a63612-a68d-431e-96d4-3fd0708e46b5',
                    name: 'AEO (fines)',
                    liabilityAccountId: '921237ae-76ff-4f4c-bf70-5c3c177b149d',
                    statutoryDeductionCategory: 'PriorityOrder',
                    currentRecord: true,
                  },
                  {
                    id: 'dabd9a53-25ac-4349-9fb3-8005ea781574',
                    name: 'AEO (civil debts)',
                    liabilityAccountId: '921237ae-76ff-4f4c-bf70-5c3c177b149d',
                    statutoryDeductionCategory: 'NonPriorityOrder',
                    currentRecord: true,
                  },
                  {
                    id: '73ae94bb-182c-4242-8d67-1a281597ca9c',
                    name: 'CTAEO',
                    liabilityAccountId: '921237ae-76ff-4f4c-bf70-5c3c177b149d',
                    statutoryDeductionCategory: 'PriorityOrder',
                    currentRecord: true,
                  },
                  {
                    id: '649a3c59-3937-43d2-b0e4-5e8942f17ffa',
                    name: 'Child Support DEO',
                    liabilityAccountId: '921237ae-76ff-4f4c-bf70-5c3c177b149d',
                    statutoryDeductionCategory: 'PriorityOrder',
                    currentRecord: true,
                  },
                  {
                    id: 'd4a4441f-452a-4067-97ac-ded4d157c319',
                    name: 'Earnings Arrestment (Scotland)',
                    liabilityAccountId: '921237ae-76ff-4f4c-bf70-5c3c177b149d',
                    statutoryDeductionCategory: 'TableBased',
                    currentRecord: true,
                  },
                  {
                    id: 'deec134a-2378-439c-89db-a71fa57fb28a',
                    name: 'Conjoined Arrestment Order (Scotland)',
                    liabilityAccountId: '921237ae-76ff-4f4c-bf70-5c3c177b149d',
                    statutoryDeductionCategory: 'TableBased',
                    currentRecord: true,
                  },
                  {
                    id: '750c7c89-0579-45b4-becc-221a52119bd4',
                    name: 'Current Maintenance Arrest (Scotland)',
                    liabilityAccountId: '921237ae-76ff-4f4c-bf70-5c3c177b149d',
                    statutoryDeductionCategory: 'NonPriorityOrder',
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
    '/EarningsOrders/:id',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getEarningsOrder',
      summary: 'Retrieves a specific earnings orders by using a unique earnings orders id',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EarningsOrderObjectSchema)),
              example: {
                id: 'e0fd1c57-e9d0-4c3f-9a1a-0355ddf7c060',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-20T23:37:30.3398526',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                statutoryDeduction: {
                  id: 'd00d0128-500b-4685-8332-8fc8743a395c',
                  name: 'AEO (maintenance)',
                  liabilityAccountId: '921237ae-76ff-4f4c-bf70-5c3c177b149d',
                  statutoryDeductionCategory: 'PriorityOrder',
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
