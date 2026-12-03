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
      tags: ['PayrollNz'],
      operationId: 'getPayRunCalendars',
      summary: 'Retrieves payrun calendars',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayRunCalendarsSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-26T23:54:48.3357097',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 2 },
                problem: null,
                payRunCalendars: [
                  {
                    payrollCalendarID: '9aa56064-990f-4ad3-a189-d966d8f6a030',
                    name: 'Weekly',
                    calendarType: 'Weekly',
                    periodStartDate: '2019-07-08T00:00:00',
                    periodEndDate: '2019-07-14T00:00:00',
                    paymentDate: '2019-07-16T00:00:00',
                    updatedDateUTC: '2019-09-24T05:08:45',
                  },
                  {
                    payrollCalendarID: 'f6931b89-d9c8-4f25-b4fa-268b5fd24197',
                    name: 'Monthly',
                    calendarType: 'Monthly',
                    periodStartDate: '2019-08-01T00:00:00',
                    periodEndDate: '2019-08-31T00:00:00',
                    paymentDate: '2019-08-23T00:00:00',
                    updatedDateUTC: '2019-09-24T03:11:16',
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
      tags: ['PayrollNz'],
      operationId: 'createPayRunCalendar',
      summary: 'Creates a new payrun calendar',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayRunCalendarObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-26T23:54:49.3159839',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                payRunCalendar: {
                  payrollCalendarID: '54e9706a-c4e8-45ff-9c63-6fcac7ee7cde',
                  name: 'My Weekly Cal',
                  calendarType: 'Weekly',
                  periodStartDate: '2020-05-01T00:00:00',
                  periodEndDate: '2020-05-07T00:00:00',
                  paymentDate: '2020-05-15T00:00:00',
                  updatedDateUTC: '2020-08-26T23:54:49.4863322',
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
    '/PayRunCalendars/:PayrollCalendarID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollNz'],
      operationId: 'getPayRunCalendar',
      summary: 'Retrieves a specific payrun calendar by using a unique payroll calendar ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayRunCalendarObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-26T23:54:48.4398063',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                payRunCalendar: {
                  payrollCalendarID: '9aa56064-990f-4ad3-a189-d966d8f6a030',
                  name: 'Weekly',
                  calendarType: 'Weekly',
                  periodStartDate: '2019-07-08T00:00:00',
                  periodEndDate: '2019-07-14T00:00:00',
                  paymentDate: '2019-07-16T00:00:00',
                  updatedDateUTC: '2019-09-24T05:08:45',
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ PayrollCalendarID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
