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
      tags: ['PayrollNz'],
      operationId: 'getSettings',
      summary: 'Retrieves settings',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SettingsSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T22:18:40.4518638',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                settings: {
                  accounts: [
                    {
                      accountID: 'fa5cdc43-643b-4ad8-b4ac-3ffe0d0f4488',
                      type: 'PAYELIABILITY',
                      code: '825',
                      name: 'PAYE Payable',
                    },
                    {
                      accountID: 'e529775e-ea49-4a19-86f0-8d3e1ecda2cd',
                      type: 'WAGESPAYABLE',
                      code: '814',
                      name: 'Wages Payable - Payroll',
                    },
                    {
                      accountID: '1c91e520-a12b-45cc-8194-99950858e5bf',
                      type: 'WAGESEXPENSE',
                      code: '477',
                      name: 'Salaries',
                    },
                    {
                      accountID: 'ac993f75-035b-433c-82e0-7b7a2d40802c',
                      type: 'BANK',
                      code: '090',
                      name: 'Business Bank Account',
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
    '/Settings/TrackingCategories',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getTrackingCategories',
      summary: 'Retrieves tracking categories',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TrackingCategoriesSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T22:18:50.0075482',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                trackingCategories: {
                  employeeGroupsTrackingCategoryID: '351953c4-8127-4009-88c3-f9cd8c9cbe9f',
                  timesheetTrackingCategoryID: 'f8c0b291-be04-497a-a083-dd9cd19658b5',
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
