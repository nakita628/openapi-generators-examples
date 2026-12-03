import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PayrollCalendarsSchema, PayrollCalendarSchema, APIExceptionSchema } from '../components'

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

export const payrollCalendarsHandler = new Hono()
  .get(
    '/PayrollCalendars',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollAu'],
      operationId: 'getPayrollCalendars',
      summary: 'Retrieves payroll calendars',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayrollCalendarsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573611063408)/',
                PayrollCalendars: [
                  {
                    PayrollCalendarID: '78bb86b9-e1ea-47ac-b75d-f087a81931de',
                    Name: 'Sid Weekly',
                    CalendarType: 'WEEKLY',
                    StartDate: '/Date(1573171200000+0000)/',
                    PaymentDate: '/Date(1573776000000+0000)/',
                    UpdatedDateUTC: '/Date(1573077687000+0000)/',
                    ReferenceDate: '/Date(1573171200000+0000)/',
                  },
                  {
                    PayrollCalendarID: '22a05fc5-386d-4950-9842-3e7a6c812135',
                    Name: 'Weekly',
                    CalendarType: 'WEEKLY',
                    StartDate: '/Date(1546560000000+0000)/',
                    PaymentDate: '/Date(1547164800000+0000)/',
                    UpdatedDateUTC: '/Date(1572916157000+0000)/',
                    ReferenceDate: '/Date(1573171200000+0000)/',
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
    '/PayrollCalendars',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollAu'],
      summary: 'Creates a Payroll Calendar',
      operationId: 'createPayrollCalendar',
      responses: {
        '200': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayrollCalendarsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1584125518649)/',
                PayrollCalendars: [
                  {
                    PayrollCalendarID: '57accbfe-f729-4be3-b3cb-8c3445c61d3a',
                    Name: 'MyCal37127',
                    CalendarType: 'WEEKLY',
                    StartDate: '/Date(1572998400000+0000)/',
                    PaymentDate: '/Date(1573516800000+0000)/',
                    UpdatedDateUTC: '/Date(1584125518633+0000)/',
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
    validator('json', toStandardSchemaV1(Type.Array(PayrollCalendarSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/PayrollCalendars/:PayrollCalendarID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollAu'],
      operationId: 'getPayrollCalendar',
      summary: 'Retrieves payroll calendar by using a unique payroll calendar ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayrollCalendarsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573611453008)/',
                PayrollCalendars: [
                  {
                    PayrollCalendarID: '78bb86b9-e1ea-47ac-b75d-f087a81931de',
                    Name: 'Sid Weekly',
                    CalendarType: 'WEEKLY',
                    StartDate: '/Date(1573171200000+0000)/',
                    PaymentDate: '/Date(1573776000000+0000)/',
                    UpdatedDateUTC: '/Date(1573077687000+0000)/',
                    ReferenceDate: '/Date(1573171200000+0000)/',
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
      'param',
      toStandardSchemaV1(
        Type.Object({
          PayrollCalendarID: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
