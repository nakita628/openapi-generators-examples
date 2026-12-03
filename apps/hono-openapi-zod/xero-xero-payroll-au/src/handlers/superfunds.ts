import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        where: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'xero-tenant-id': z.string(),
        'if-modified-since': z.iso.datetime({ offset: true }).exactOptional(),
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
    validator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    validator('json', z.array(SuperFundSchema)),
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
    validator(
      'param',
      z.object({
        SuperFundID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    validator('header', z.object({ 'xero-tenant-id': z.string() })),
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
    validator(
      'param',
      z.object({
        SuperFundID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      }),
    ),
    validator(
      'header',
      z.object({ 'xero-tenant-id': z.string(), 'idempotency-key': z.string().exactOptional() }),
    ),
    validator('json', z.array(SuperFundSchema)),
    (c) => { throw new Error('Not implemented') },
  )
