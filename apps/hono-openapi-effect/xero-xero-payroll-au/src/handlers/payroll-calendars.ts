import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { PayrollCalendarsSchema, PayrollCalendarSchema, APIExceptionSchema } from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(PayrollCalendarsSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          where: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'if-modified-since': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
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
              schema: resolver(Schema.toStandardSchemaV1(PayrollCalendarsSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(PayrollCalendarSchema))),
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
              schema: resolver(Schema.toStandardSchemaV1(PayrollCalendarsSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PayrollCalendarID: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
