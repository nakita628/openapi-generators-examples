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
      tags: ['PayrollAuV2'],
      operationId: 'getTimesheets',
      summary: 'Retrieves timesheets',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetsSchema)),
              example: {
                id: 'd81c2087-3ecb-4d91-b775-73d85f593370',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-13T21:54:01.8865016',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 1 },
                problem: null,
                timesheets: [
                  {
                    timesheetID: '0c94d453-3d8c-4167-8c25-b4025121d18b',
                    payrollCalendarID: '216d80e6-af55-47b1-b718-9457c3f5d2fe',
                    employeeID: 'aad6b292-7b94-408b-93f6-e489867e3fb0',
                    startDate: '2020-04-13T00:00:00',
                    endDate: '2020-04-19T00:00:00',
                    status: 'Approved',
                    totalHours: 16,
                    updatedDateUTC: '2020-04-13T21:53:39',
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
      tags: ['PayrollAuV2'],
      operationId: 'createTimesheet',
      summary: 'Creates a new timesheet',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetObjectSchema)),
              example: {
                id: 'ef0aa7e2-6f7f-43f6-9186-af670dce7c69',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-21T03:07:37.0148822',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                timesheet: {
                  timesheetID: '88d2038a-06f7-4b8a-bdab-809804c0aa1d',
                  payrollCalendarID: '216d80e6-af55-47b1-b718-9457c3f5d2fe',
                  employeeID: 'aad6b292-7b94-408b-93f6-e489867e3fb0',
                  startDate: '2020-04-13T00:00:00',
                  endDate: '2020-04-19T00:00:00',
                  status: 'Draft',
                  totalHours: 14,
                  updatedDateUTC: '2020-04-21T03:07:36.8132834',
                  timesheetLines: [
                    {
                      timesheetLineID: '03060d0c-b14a-4339-aced-51cb2e5313b7',
                      date: '2020-04-15T00:00:00',
                      earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                      trackingItemID: null,
                      numberOfUnits: 6,
                    },
                    {
                      timesheetLineID: '53ebdb54-b604-4d15-8c42-5162a7fe88e6',
                      date: '2020-04-13T00:00:00',
                      earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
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
      tags: ['PayrollAuV2'],
      operationId: 'getTimesheet',
      summary: 'Retrieve a specific timesheet by using a unique timesheet ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetObjectSchema)),
              example: {
                id: '504259ac-df26-482e-bd0a-d792d96453bb',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-14T16:41:00.5013526',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                timesheet: {
                  timesheetID: '25c59963-5df2-43c3-88f6-25a3caa63084',
                  payrollCalendarID: '216d80e6-af55-47b1-b718-9457c3f5d2fe',
                  employeeID: 'aad6b292-7b94-408b-93f6-e489867e3fb0',
                  startDate: '2020-04-13T00:00:00',
                  endDate: '2020-04-19T00:00:00',
                  status: 'Draft',
                  totalHours: 14,
                  updatedDateUTC: '2020-04-14T16:31:35',
                  timesheetLines: [
                    {
                      timesheetLineID: '6cc1e5c3-f080-4dbc-a82b-bea256ef939f',
                      date: '2020-04-13T00:00:00',
                      earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                      trackingItemID: null,
                      numberOfUnits: 8,
                    },
                    {
                      timesheetLineID: '3d900df1-9859-492b-9b00-155860158c0d',
                      date: '2020-04-15T00:00:00',
                      earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                      trackingItemID: null,
                      numberOfUnits: 6,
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
      tags: ['PayrollAuV2'],
      operationId: 'deleteTimesheet',
      summary: 'Deletes a specific timesheet',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TimesheetLineSchema)) },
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
      tags: ['PayrollAuV2'],
      operationId: 'createTimesheetLine',
      summary: 'Creates a new timesheet line for a specific timesheet using a unique timesheet ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetLineObjectSchema)),
              example: {
                id: 'cf701261-529e-47cd-8156-5ec9ab3394ff',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-14T17:19:22.8599292',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                timesheetLine: {
                  timesheetLineID: '56fce87e-7f0d-4c19-8f74-7f5656651c81',
                  date: '2020-04-14T00:00:00',
                  earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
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
      tags: ['PayrollAuV2'],
      operationId: 'approveTimesheet',
      summary: 'Approves a specific timesheet',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetObjectSchema)),
              example: {
                id: '94c27148-2749-4d85-bc1a-986e6de230ae',
                providerName: 'provider-name',
                dateTimeUTC: '2020-06-01T20:32:19.7577043',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                timesheet: {
                  timesheetID: '62bd8b5f-8e90-4868-a0e6-62f994f7d659',
                  payrollCalendarID: '216d80e6-af55-47b1-b718-9457c3f5d2fe',
                  employeeID: 'aad6b292-7b94-408b-93f6-e489867e3fb0',
                  startDate: '2020-04-13T00:00:00',
                  endDate: '2020-04-19T00:00:00',
                  status: 'Approved',
                  totalHours: 9,
                  updatedDateUTC: '2020-06-01T20:32:19.9534744',
                  timesheetLines: [
                    {
                      timesheetLineID: 'ce6db38f-efe9-49dc-ae42-7e6bad3cb167',
                      date: '2020-04-14T00:00:00',
                      earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                      trackingItemID: null,
                      numberOfUnits: 2,
                    },
                    {
                      timesheetLineID: 'bc8004d2-5965-4f4e-8e46-0519040b4a05',
                      date: '2020-04-15T00:00:00',
                      earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                      trackingItemID: null,
                      numberOfUnits: 6,
                    },
                    {
                      timesheetLineID: 'fd00cd5a-7d0c-4cb7-85ff-66bd3ed2439a',
                      date: '2020-04-14T00:00:00',
                      earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                      trackingItemID: null,
                      numberOfUnits: 1,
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
      tags: ['PayrollAuV2'],
      operationId: 'revertTimesheet',
      summary: 'Reverts a specific timesheet to draft',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetObjectSchema)),
              example: {
                id: 'a774530a-a50c-4480-a094-358cf80a7d98',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-14T17:49:23.1119111',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                timesheet: {
                  timesheetID: '0fd483c0-3302-48c6-bbd5-7247c9a02460',
                  payrollCalendarID: '216d80e6-af55-47b1-b718-9457c3f5d2fe',
                  employeeID: 'aad6b292-7b94-408b-93f6-e489867e3fb0',
                  startDate: '2020-04-13T00:00:00',
                  endDate: '2020-04-19T00:00:00',
                  status: 'Draft',
                  totalHours: 15,
                  updatedDateUTC: '2020-04-14T17:49:23.2188538',
                  timesheetLines: [
                    {
                      timesheetLineID: '17a08549-1ed1-416b-83e2-c65040119a02',
                      date: '2020-04-13T00:00:00',
                      earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                      trackingItemID: null,
                      numberOfUnits: 8,
                    },
                    {
                      timesheetLineID: '0e912b7d-dc3f-4b95-a466-3f0f5c8581cb',
                      date: '2020-04-15T00:00:00',
                      earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                      trackingItemID: null,
                      numberOfUnits: 6,
                    },
                    {
                      timesheetLineID: 'd0faac99-f2d4-42b9-ab00-9c2bc6e8fe3a',
                      date: '2020-04-14T00:00:00',
                      earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
                      trackingItemID: null,
                      numberOfUnits: 1,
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
      tags: ['PayrollAuV2'],
      operationId: 'updateTimesheetLine',
      summary: 'Updates a specific timesheet line for a specific timesheet',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TimesheetLineObjectSchema)),
              example: {
                id: '582b87a6-14f3-409b-be89-f9b9c49db983',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-14T18:07:30.718153',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                timesheetLine: {
                  timesheetLineID: 'c88edcad-af32-4536-a682-9a4772c21c8d',
                  date: '2020-04-14T00:00:00',
                  earningsRateID: '87f5b43a-cf51-4b74-92de-94c819e82d27',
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
      tags: ['PayrollAuV2'],
      operationId: 'deleteTimesheetLine',
      summary: 'Deletes a specific timesheet line',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TimesheetLineSchema)) },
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
