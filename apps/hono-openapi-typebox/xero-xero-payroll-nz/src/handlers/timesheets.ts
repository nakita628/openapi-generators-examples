import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProblemSchema,
  TimesheetsSchema,
  TimesheetObjectSchema,
  TimesheetSchema,
  TimesheetLineObjectSchema,
  TimesheetLineSchema,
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
      tags: ['PayrollNz'],
      operationId: 'getTimesheets',
      summary: 'Retrieves timesheets',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetsSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T21:07:39.0921081',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 1 },
                problem: null,
                timesheets: [
                  {
                    timesheetID: 'f2a2aff0-9944-411e-bc58-44f22304188d',
                    payrollCalendarID: 'f6931b89-d9c8-4f25-b4fa-268b5fd24197',
                    employeeID: '272a7559-1b8f-4d3a-977b-d05578cb9546',
                    startDate: '2020-08-01T00:00:00',
                    endDate: '2020-08-31T00:00:00',
                    status: 'Draft',
                    totalHours: 17,
                    updatedDateUTC: '2020-08-28T20:50:40',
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
          filter: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          startDate: Type.Optional(Type.String()),
          endDate: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets',
    describeRoute({
      security: [{ OAuth2: ['payroll.timesheets'] }],
      tags: ['PayrollNz'],
      operationId: 'createTimesheet',
      summary: 'Creates a new timesheet',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T21:07:41.7980254',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                timesheet: {
                  timesheetID: 'd227445a-4188-453a-a196-48163a38188c',
                  payrollCalendarID: '9aa56064-990f-4ad3-a189-d966d8f6a030',
                  employeeID: '68342973-c405-4b86-b5d3-d7b877c27995',
                  startDate: '2020-04-13T00:00:00',
                  endDate: '2020-04-19T00:00:00',
                  status: 'Draft',
                  totalHours: 14,
                  updatedDateUTC: '2020-08-28T21:07:41.9676218',
                  timesheetLines: [
                    {
                      timesheetLineID: 'ebeda184-6f42-4c44-a19c-3c0308578153',
                      date: '2020-04-15T00:00:00',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      trackingItemID: null,
                      numberOfUnits: 6,
                    },
                    {
                      timesheetLineID: 'e8e9d84f-d01d-4ab9-9584-3996c898b89c',
                      date: '2020-04-13T00:00:00',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      trackingItemID: null,
                      numberOfUnits: 8,
                    },
                  ],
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
    validator('json', toStandardSchemaV1(TimesheetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Timesheets/:TimesheetID',
    describeRoute({
      security: [{ OAuth2: ['payroll.timesheets', 'payroll.timesheets.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getTimesheet',
      summary: 'Retrieves a specific timesheet by using a unique timesheet ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T21:07:39.0637818',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                timesheet: {
                  timesheetID: 'f2a2aff0-9944-411e-bc58-44f22304188d',
                  payrollCalendarID: 'f6931b89-d9c8-4f25-b4fa-268b5fd24197',
                  employeeID: '272a7559-1b8f-4d3a-977b-d05578cb9546',
                  startDate: '2020-08-01T00:00:00',
                  endDate: '2020-08-31T00:00:00',
                  status: 'Draft',
                  totalHours: 17,
                  updatedDateUTC: '2020-08-28T20:50:40',
                  timesheetLines: [
                    {
                      timesheetLineID: '3397aab1-6cac-4804-a72b-00f396b04a08',
                      date: '2020-08-01T00:00:00',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      trackingItemID: null,
                      numberOfUnits: 7,
                    },
                    {
                      timesheetLineID: '11f3608f-c53a-474d-ba17-053849de318b',
                      date: '2020-08-02T00:00:00',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      trackingItemID: null,
                      numberOfUnits: 5,
                    },
                    {
                      timesheetLineID: 'f5b416b7-d431-4d54-baff-9cd6de620c70',
                      date: '2020-08-03T00:00:00',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      trackingItemID: null,
                      numberOfUnits: 5,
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
      toStandardSchemaV1(Type.Object({ TimesheetID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Timesheets/:TimesheetID',
    describeRoute({
      security: [{ OAuth2: ['payroll.timesheets'] }],
      tags: ['PayrollNz'],
      operationId: 'deleteTimesheet',
      summary: 'Deletes a timesheet',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetLineSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T21:07:41.4217222',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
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
      'param',
      toStandardSchemaV1(Type.Object({ TimesheetID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets/:TimesheetID/Lines',
    describeRoute({
      security: [{ OAuth2: ['payroll.timesheets'] }],
      tags: ['PayrollNz'],
      operationId: 'createTimesheetLine',
      summary: 'Create a new timesheet line for a specific time sheet',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetLineObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T21:07:39.5955147',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                timesheetLine: {
                  timesheetLineID: '10c3c63e-6cd0-4630-861f-08a2baa657fa',
                  date: '2020-08-03T00:00:00',
                  earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                  trackingItemID: null,
                  numberOfUnits: 1,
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
      'param',
      toStandardSchemaV1(Type.Object({ TimesheetID: Type.String({ format: 'uuid' }) })),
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
    validator('json', toStandardSchemaV1(TimesheetLineSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets/:TimesheetID/Approve',
    describeRoute({
      security: [{ OAuth2: ['payroll.timesheets'] }],
      tags: ['PayrollNz'],
      operationId: 'approveTimesheet',
      summary: 'Approves a timesheet',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T21:07:40.3918669',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                timesheet: {
                  timesheetID: 'f2a2aff0-9944-411e-bc58-44f22304188d',
                  payrollCalendarID: 'f6931b89-d9c8-4f25-b4fa-268b5fd24197',
                  employeeID: '272a7559-1b8f-4d3a-977b-d05578cb9546',
                  startDate: '2020-08-01T00:00:00',
                  endDate: '2020-08-31T00:00:00',
                  status: 'Approved',
                  totalHours: 13,
                  updatedDateUTC: '2020-08-28T21:07:40.5613405',
                  timesheetLines: [
                    {
                      timesheetLineID: '10c3c63e-6cd0-4630-861f-08a2baa657fa',
                      date: '2020-08-03T00:00:00',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      trackingItemID: null,
                      numberOfUnits: 1,
                    },
                    {
                      timesheetLineID: '3397aab1-6cac-4804-a72b-00f396b04a08',
                      date: '2020-08-04T00:00:00',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      trackingItemID: null,
                      numberOfUnits: 2,
                    },
                    {
                      timesheetLineID: '11f3608f-c53a-474d-ba17-053849de318b',
                      date: '2020-08-02T00:00:00',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      trackingItemID: null,
                      numberOfUnits: 5,
                    },
                    {
                      timesheetLineID: 'f5b416b7-d431-4d54-baff-9cd6de620c70',
                      date: '2020-08-03T00:00:00',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      trackingItemID: null,
                      numberOfUnits: 5,
                    },
                  ],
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
      'param',
      toStandardSchemaV1(Type.Object({ TimesheetID: Type.String({ format: 'uuid' }) })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Timesheets/:TimesheetID/RevertToDraft',
    describeRoute({
      security: [{ OAuth2: ['payroll.timesheets'] }],
      tags: ['PayrollNz'],
      operationId: 'revertTimesheet',
      summary: 'Reverts a timesheet to draft',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T21:07:41.3053619',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                timesheet: {
                  timesheetID: 'f2a2aff0-9944-411e-bc58-44f22304188d',
                  payrollCalendarID: 'f6931b89-d9c8-4f25-b4fa-268b5fd24197',
                  employeeID: '272a7559-1b8f-4d3a-977b-d05578cb9546',
                  startDate: '2020-08-01T00:00:00',
                  endDate: '2020-08-31T00:00:00',
                  status: 'Draft',
                  totalHours: 13,
                  updatedDateUTC: '2020-08-28T21:07:41.2608622',
                  timesheetLines: [
                    {
                      timesheetLineID: '10c3c63e-6cd0-4630-861f-08a2baa657fa',
                      date: '2020-08-03T00:00:00',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      trackingItemID: null,
                      numberOfUnits: 1,
                    },
                    {
                      timesheetLineID: '3397aab1-6cac-4804-a72b-00f396b04a08',
                      date: '2020-08-04T00:00:00',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      trackingItemID: null,
                      numberOfUnits: 2,
                    },
                    {
                      timesheetLineID: '11f3608f-c53a-474d-ba17-053849de318b',
                      date: '2020-08-02T00:00:00',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      trackingItemID: null,
                      numberOfUnits: 5,
                    },
                    {
                      timesheetLineID: 'f5b416b7-d431-4d54-baff-9cd6de620c70',
                      date: '2020-08-03T00:00:00',
                      earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                      trackingItemID: null,
                      numberOfUnits: 5,
                    },
                  ],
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
      'param',
      toStandardSchemaV1(Type.Object({ TimesheetID: Type.String({ format: 'uuid' }) })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Timesheets/:TimesheetID/Lines/:TimesheetLineID',
    describeRoute({
      security: [{ OAuth2: ['payroll.timesheets'] }],
      tags: ['PayrollNz'],
      operationId: 'updateTimesheetLine',
      summary: 'Updates a timesheet line for a specific timesheet',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetLineObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T21:07:39.9074596',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                timesheetLine: {
                  timesheetLineID: '3397aab1-6cac-4804-a72b-00f396b04a08',
                  date: '2020-08-04T00:00:00',
                  earningsRateID: 'f9d8f5b5-9049-47f4-8541-35e200f750a5',
                  trackingItemID: null,
                  numberOfUnits: 2,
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
      'param',
      toStandardSchemaV1(
        Type.Object({
          TimesheetID: Type.String({ format: 'uuid' }),
          TimesheetLineID: Type.String({ format: 'uuid' }),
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
    validator('json', toStandardSchemaV1(TimesheetLineSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Timesheets/:TimesheetID/Lines/:TimesheetLineID',
    describeRoute({
      security: [{ OAuth2: ['payroll.timesheets'] }],
      tags: ['PayrollNz'],
      operationId: 'deleteTimesheetLine',
      summary: 'Deletes a timesheet line for a specific timesheet',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetLineSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-28T22:01:51.861069',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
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
      'param',
      toStandardSchemaV1(
        Type.Object({
          TimesheetID: Type.String({ format: 'uuid' }),
          TimesheetLineID: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
