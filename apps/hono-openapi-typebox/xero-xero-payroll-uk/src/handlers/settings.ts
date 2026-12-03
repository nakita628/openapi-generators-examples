import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SettingsSchema, TrackingCategoriesSchema } from '../components'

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

export const settingsHandler = new Hono()
  .get(
    '/Settings',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getSettings',
      summary: 'Retrieves payroll settings',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SettingsSchema)),
              example: {
                id: '3cb41871-980a-47e4-878f-7c576b0d3677',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-10T21:27:04.8905569',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                settings: {
                  accounts: [
                    {
                      accountID: '9ee28149-32a9-4661-8eab-a28738696983',
                      type: 'WAGESPAYABLE',
                      code: '814',
                      name: 'Wages Payable - Payroll',
                    },
                    {
                      accountID: '81da553d-c6c6-411e-95df-cc4ac8f7e1c2',
                      type: 'WAGESEXPENSE',
                      code: '477',
                      name: 'Salaries',
                    },
                    {
                      accountID: 'bd9e85e0-0478-433d-ae9f-0b3c4f04bfe4',
                      type: 'BANK',
                      code: '090',
                      name: 'Business Bank Account',
                    },
                    {
                      accountID: '43072840-e67b-45df-8b90-f52ebedb2779',
                      type: 'PAYELIABILITY',
                      code: '825',
                      name: 'PAYE Payable',
                    },
                    {
                      accountID: 'a2377a9f-f5bd-4327-8f85-e3461b591912',
                      type: 'NICLIABILITY',
                      code: '826',
                      name: 'NIC Payable',
                    },
                    {
                      accountID: '4e24254c-2770-433d-9845-8925ded5e14a',
                      type: 'EMPLOYERSNIC',
                      code: '479',
                      name: 'Employers National Insurance',
                    },
                    {
                      accountID: '9ee28149-32a9-4661-8eab-a28738696983',
                      type: 'PAYEECONTRIBUTION',
                      code: '814',
                      name: 'Wages Payable - Payroll',
                    },
                  ],
                },
              },
            },
          },
        },
      },
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Settings/trackingCategories',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getTrackingCategories',
      summary: 'Retrieves tracking categories',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TrackingCategoriesSchema)),
              example: {
                id: 'e56628f7-a25e-4d23-88c5-56e2895e2143',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-10T21:13:21.498344',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                trackingCategories: {
                  employeeGroupsTrackingCategoryID: '9d8ad8f6-0d0f-41e0-8851-ef47e8b54ae6',
                  timesheetTrackingCategoryID: '1d7d2015-10e7-4ecb-8b44-f331c8b63e2d',
                },
              },
            },
          },
        },
      },
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
