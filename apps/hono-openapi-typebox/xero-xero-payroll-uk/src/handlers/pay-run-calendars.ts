import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProblemSchema,
  PayRunCalendarsSchema,
  PayRunCalendarObjectSchema,
  PayRunCalendarSchema,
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

export const payRunCalendarsHandler = new Hono()
  .get(
    '/PayRunCalendars',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getPayRunCalendars',
      summary: 'Retrieves payrun calendars',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayRunCalendarsSchema)),
              example: {
                id: 'f66c8da6-06c1-47c7-a415-366cb3991858',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-25T18:39:43.9215965',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 3 },
                problem: null,
                payRunCalendars: [
                  {
                    payrollCalendarID: '216d80e6-af55-47b1-b718-9457c3f5d2fe',
                    name: 'Weekly ',
                    calendarType: 'Weekly',
                    periodStartDate: '2020-02-10T00:00:00',
                    periodEndDate: '2020-02-16T00:00:00',
                    paymentDate: '2020-02-17T00:00:00',
                    updatedDateUTC: '2020-02-13T16:53:54',
                  },
                  {
                    payrollCalendarID: 'd45bc68f-59d6-4000-929d-1058dcfa79e1',
                    name: 'Fortnightly ',
                    calendarType: 'Fortnightly',
                    periodStartDate: '2020-02-03T00:00:00',
                    periodEndDate: '2020-02-16T00:00:00',
                    paymentDate: '2020-02-10T00:00:00',
                    updatedDateUTC: '2020-02-10T10:02:09',
                  },
                  {
                    payrollCalendarID: '5e813d9e-949c-461f-8a89-e9ee8955a254',
                    name: 'Monthly ',
                    calendarType: 'Monthly',
                    periodStartDate: '2020-03-03T00:00:00',
                    periodEndDate: '2020-04-02T00:00:00',
                    paymentDate: '2020-03-31T00:00:00',
                    updatedDateUTC: '2020-02-13T16:54:07',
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
  .post(
    '/PayRunCalendars',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollUk'],
      operationId: 'createPayRunCalendar',
      summary: 'Creates a new payrun calendar',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayRunCalendarObjectSchema)),
              example: {
                id: 'ef25e7f2-b5d6-454c-8147-396c373565dd',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-13T17:01:06.2708245',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                payRunCalendar: {
                  payrollCalendarID: '5f29322d-9123-49be-bef0-9b14c35653d1',
                  name: 'My Weekly Cal',
                  calendarType: 'Weekly',
                  periodStartDate: '2020-05-01T00:00:00',
                  periodEndDate: '2020-05-07T00:00:00',
                  paymentDate: '2020-05-15T00:00:00',
                  updatedDateUTC: '2020-04-13T17:01:06.4944331',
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
    validator('json', toStandardSchemaV1(PayRunCalendarSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PayRunCalendars/:PayRunCalendarID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getPayRunCalendar',
      summary: 'Retrieves a specific payrun calendar by using a unique payrun calendar ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayRunCalendarObjectSchema)),
              example: {
                id: 'dae942a3-b4fb-4b24-839b-14e1073f8cca',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-13T16:48:49.6902155',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                payRunCalendar: {
                  payrollCalendarID: '216d80e6-af55-47b1-b718-9457c3f5d2fe',
                  name: 'Weekly ',
                  calendarType: 'Weekly',
                  periodStartDate: '2020-02-10T00:00:00',
                  periodEndDate: '2020-02-16T00:00:00',
                  paymentDate: '2020-02-17T00:00:00',
                  updatedDateUTC: '2020-02-13T16:53:54',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ PayRunCalendarID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
