import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BudgetsSchema } from '../components'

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

export const budgetsHandler = new Hono()
  .get(
    '/Budgets',
    describeRoute({
      security: [{ OAuth2: ['accounting.budgets.read'] }],
      tags: ['Accounting'],
      operationId: 'getBudgets',
      summary: 'Retrieve a list of budgets',
      responses: {
        '200': {
          description: 'Success - return response of type Budgets array with 0 to N Budgets',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BudgetsSchema)),
              example: {
                Id: '04e93d48-e72f-4775-b7dd-15a041fab972',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551399323399)/',
                Budgets: [
                  {
                    BudgetID: '847da917-9565-466c-a9cd-3ecf7eb9d094',
                    CreatedIn: 'BUDGETS_MANAGER',
                    Status: 'APPROVED',
                    Description: 'FY2021 budget',
                    Type: 'TRACKING',
                    UpdatedDateUTC: '/Date(1622138002077+0000)/',
                    BudgetLines: [],
                    Tracking: [],
                  },
                  {
                    BudgetID: '93a4bab1-0021-4320-a2ec-c250528b4bc5',
                    CreatedIn: 'XERO_ANALYTICS',
                    Status: 'APPROVED',
                    Description: 'Overall Budget',
                    Type: 'OVERALL',
                    UpdatedDateUTC: '/Date(1622137786913+0000)/',
                    BudgetLines: [],
                    Tracking: [],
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
          IDs: Type.Optional(Type.String()),
          DateTo: Type.Optional(Type.String({ format: 'date' })),
          DateFrom: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Budgets/:BudgetID',
    describeRoute({
      security: [{ OAuth2: ['accounting.budgets.read'] }],
      tags: ['Accounting'],
      operationId: 'getBudget',
      summary: 'Retrieves a specific budget, which includes budget lines',
      responses: {
        '200': {
          description: 'Success - return response of type Invoices array with specified Invoices',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BudgetsSchema)),
              example: {
                Id: '04e93d48-e72f-4775-b7dd-15a041fab972',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551399323399)/',
                Budgets: {
                  BudgetID: 'c1d195d4-92aa-4abd-867a-7ac2f9d60500',
                  CreatedIn: 'BUDGETS_MANAGER',
                  Type: 'TRACKING',
                  Description: 'Daniels Northern Budget',
                  UpdatedDateUTC: '2017-08-14T01:18:26.74',
                  Tracking: [
                    {
                      TrackingCategoryID: 'e94ba240-3edf-4ef3-8317-10147b968f94',
                      Name: 'Region',
                      TrackingOptionID: 'e94ba240-3edf-4ef3-8317-10147b968f94',
                      Option: 'North',
                    },
                    {
                      TrackingCategoryID: 'd8580491-4167-4a81-9624-ad3bdd8e46ce',
                      Name: 'Salesperson',
                      TrackingOptionID: '9c24de87-a2b7-439d-a216-35d1af7bdec3',
                      Option: 'Daniel',
                    },
                  ],
                  BudgetLines: [
                    {
                      AccountID: '9c24de87-a2b7-439d-a216-35d1af7bdec3',
                      AccountCode: '200',
                      BudgetBalances: [
                        { Period: '2019-08', Amount: '1000' },
                        { Period: '2019-09', Amount: '1050' },
                        { Period: '2019-10', Amount: '1102' },
                      ],
                    },
                    {
                      AccountID: '385f90ae-e798-4990-9b1c-db8eb8b735c2',
                      AccountCode: '420',
                      BudgetBalances: [
                        { Period: '2019-08', Amount: '500' },
                        { Period: '2019-09', Amount: '505' },
                        { Period: '2019-10', Amount: '510' },
                      ],
                    },
                  ],
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ BudgetID: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          DateTo: Type.Optional(Type.String({ format: 'date' })),
          DateFrom: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
