import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SuperFundsSchema, SuperFundSchema, APIExceptionSchema } from '../components'

export const superfundsHandler = new Hono()
  .get(
    '/Superfunds',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollAu'],
      operationId: 'getSuperfunds',
      summary: 'Retrieves superfunds',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(SuperFundsSchema),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573570941142)/',
                SuperFunds: [
                  {
                    SuperFundID: 'fde8e070-bf59-4e56-b1d7-c75a09474b8d',
                    Name: 'Accumulate Plus (Commonwealth Bank Group Super)',
                    Type: 'REGULATED',
                    USI: 'OSF0001AU',
                    UpdatedDateUTC: '/Date(1573510468000+0000)/',
                  },
                  {
                    SuperFundID: '69079de5-67ef-43bb-b5a5-3e7c2ccad7f0',
                    Name: 'AMG Super',
                    Type: 'REGULATED',
                    USI: 'PTC0133AU',
                    UpdatedDateUTC: '/Date(1573490487000+0000)/',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: { 'application/json': { schema: resolver(APIExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'where?': 'string',
        'order?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'xero-tenant-id': 'string',
        'if-modified-since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Superfunds',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollAu'],
      summary: 'Creates a superfund',
      operationId: 'createSuperfund',
      responses: {
        '200': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(SuperFundsSchema),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573583393024)/',
                SuperFunds: [
                  {
                    SuperFundID: 'e02e44eb-2dba-4d5e-84da-8a0c3a4a4fef',
                    Name: 'AMG Super',
                    Type: 'REGULATED',
                    ABN: '30099320583',
                    USI: 'PTC0133AU',
                    AccountNumber: 'FB36350',
                    AccountName: 'Foo38428',
                    UpdatedDateUTC: '/Date(1573583393009+0000)/',
                  },
                ],
              },
            },
          },
        },
        '400': { description: 'invalid input, object invalid - TODO' },
      },
    }),
    validator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    validator('json', type(SuperFundSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Superfunds/:SuperFundID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollAu'],
      summary: 'Retrieves a superfund by using a unique superfund ID',
      operationId: 'getSuperfund',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(SuperFundsSchema),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573571518603)/',
                SuperFunds: [
                  {
                    SuperFundID: '540f4327-dda2-4b36-9c2f-2fe1c93a72b5',
                    Name: 'My Self Managed one',
                    Type: 'SMSF',
                    ABN: '53004085616',
                    EmployerNumber: '9876543',
                    BSB: '324324',
                    AccountNumber: '234234234',
                    AccountName: 'My Checking',
                    UpdatedDateUTC: '/Date(1573571429000+0000)/',
                    ElectronicServiceAddress: 'FG48739',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator('param', type({ SuperFundID: 'string.uuid' })),
    validator('header', type({ 'xero-tenant-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Superfunds/:SuperFundID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollAu'],
      summary: 'Updates a superfund',
      operationId: 'updateSuperfund',
      description: 'Update properties on a single Superfund',
      responses: {
        '200': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(SuperFundsSchema),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573570941547)/',
                SuperFunds: [
                  {
                    SuperFundID: 'fde8e070-bf59-4e56-b1d7-c75a09474b8d',
                    Name: 'Accumulate Plus (Commonwealth Bank Group Super)',
                    Type: 'REGULATED',
                    ABN: '24248426878',
                    USI: 'OSF0001AU',
                    UpdatedDateUTC: '/Date(1573510468000+0000)/',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator('param', type({ SuperFundID: 'string.uuid' })),
    validator('header', type({ 'xero-tenant-id': 'string', 'idempotency-key?': 'string' })),
    validator('json', type(SuperFundSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
