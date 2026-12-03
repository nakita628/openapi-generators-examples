import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TimesheetsSchema,
  TimesheetObjectSchema,
  TimesheetSchema,
  APIExceptionSchema,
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

export const timesheetsHandler = new Hono()
  .get(
    '/Timesheets',
    describeRoute({
      security: [{ OAuth2: ['payroll.timesheets', 'payroll.timesheets.read'] }],
      tags: ['PayrollAu'],
      operationId: 'getTimesheets',
      summary: 'Retrieves timesheets',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573516183708)/',
                Timesheets: [
                  {
                    TimesheetID: '863bbd31-0447-4419-80d5-d733d5e723ba',
                    EmployeeID: 'b34e89ff-770d-4099-b7e5-f968767118bc',
                    StartDate: '/Date(1547769600000)/',
                    EndDate: '/Date(1548288000000)/',
                    Status: 'APPROVED',
                    Hours: 24,
                    TimesheetLines: [
                      {
                        EarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                        NumberOfUnits: [4, 4, 4, 4, 4, 4, 0],
                        UpdatedDateUTC: '/Date(1572915827000+0000)/',
                      },
                    ],
                    UpdatedDateUTC: '/Date(1572915827000+0000)/',
                  },
                  {
                    TimesheetID: '544eb3a7-0d63-495b-90ae-f6aa3c26c2c8',
                    EmployeeID: '7aa04979-ded5-44d9-b09a-793749425844',
                    StartDate: '/Date(1572566400000)/',
                    EndDate: '/Date(1573084800000)/',
                    Status: 'APPROVED',
                    Hours: 10,
                    TimesheetLines: [
                      {
                        EarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                        NumberOfUnits: [2, 2, 2, 2, 2, 0, 0],
                        UpdatedDateUTC: '/Date(1572916045000+0000)/',
                      },
                    ],
                    UpdatedDateUTC: '/Date(1572916045000+0000)/',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          where: Type.Optional(Type.String()),
          order: Type.Optional(Type.String()),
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'if-modified-since': Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets',
    describeRoute({
      security: [{ OAuth2: ['payroll.timesheets'] }],
      tags: ['PayrollAu'],
      summary: 'Creates a timesheet',
      operationId: 'createTimesheet',
      responses: {
        '200': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573516185143)/',
                Timesheets: [
                  {
                    TimesheetID: 'a7eb0a79-8511-4ee7-b473-3a25f28abcb9',
                    EmployeeID: 'b34e89ff-770d-4099-b7e5-f968767118bc',
                    StartDate: '/Date(1573171200000+0000)/',
                    EndDate: '/Date(1573689600000+0000)/',
                    Status: 'DRAFT',
                    Hours: 22,
                    TimesheetLines: [
                      {
                        EarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                        TrackingItemID: 'af5e9ce2-2349-4136-be99-3561b189f473',
                        NumberOfUnits: [2, 10, 0, 0, 5, 0, 5],
                        UpdatedDateUTC: '/Date(1573516185127+0000)/',
                      },
                    ],
                    UpdatedDateUTC: '/Date(1573516185127+0000)/',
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
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Array(TimesheetSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Timesheets/:TimesheetID',
    describeRoute({
      security: [{ OAuth2: ['payroll.timesheets', 'payroll.timesheets.read'] }],
      tags: ['PayrollAu'],
      summary: 'Retrieves a timesheet by using a unique timesheet id',
      operationId: 'getTimesheet',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetObjectSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573516184161)/',
                Timesheet: {
                  TimesheetID: 'df954ca3-3a70-47e9-9a3e-80711e7c5f90',
                  EmployeeID: 'b34e89ff-770d-4099-b7e5-f968767118bc',
                  StartDate: '/Date(1547164800000+0000)/',
                  EndDate: '/Date(1547683200000+0000)/',
                  Status: 'APPROVED',
                  Hours: 15,
                  TimesheetLines: [
                    {
                      EarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                      NumberOfUnits: [3, 3, 3, 3, 0, 3, 0],
                      UpdatedDateUTC: '/Date(1572915797000+0000)/',
                    },
                  ],
                  UpdatedDateUTC: '/Date(1572915797000+0000)/',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          TimesheetID: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets/:TimesheetID',
    describeRoute({
      security: [{ OAuth2: ['payroll.timesheets'] }],
      tags: ['PayrollAu'],
      summary: 'Updates a timesheet',
      operationId: 'updateTimesheet',
      description: 'Update properties on a single timesheet',
      responses: {
        '200': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: '3f93110a-df13-49c7-b82f-a069813df188',
                DateTimeUTC: '/Date(1573516185258)/',
                Timesheets: [
                  {
                    TimesheetID: 'a7eb0a79-8511-4ee7-b473-3a25f28abcb9',
                    EmployeeID: 'b34e89ff-770d-4099-b7e5-f968767118bc',
                    StartDate: '/Date(1573171200000+0000)/',
                    EndDate: '/Date(1573689600000+0000)/',
                    Status: 'APPROVED',
                    Hours: 22,
                    TimesheetLines: [
                      {
                        EarningsRateID: 'ab874dfb-ab09-4c91-954e-43acf6fc23b4',
                        TrackingItemID: 'af5e9ce2-2349-4136-be99-3561b189f473',
                        NumberOfUnits: [2, 10, 0, 0, 5, 0, 5],
                        UpdatedDateUTC: '/Date(1573516185227+0000)/',
                      },
                    ],
                    UpdatedDateUTC: '/Date(1573516185227+0000)/',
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
      toStandardSchemaV1(
        Type.Object({
          TimesheetID: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Array(TimesheetSchema))),
    (c) => { throw new Error('Not implemented') },
  )
