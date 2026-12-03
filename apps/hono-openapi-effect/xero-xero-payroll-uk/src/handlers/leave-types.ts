import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ProblemSchema,
  LeaveTypesSchema,
  LeaveTypeObjectSchema,
  LeaveTypeSchema,
} from '../components'

export const leaveTypesHandler = new Hono()
  .get(
    '/LeaveTypes',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getLeaveTypes',
      summary: 'Retrieves leave types',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LeaveTypesSchema)),
              example: {
                id: 'cb429b37-78d3-4b15-9788-83cbd1fd3f72',
                providerName: 'provider-name',
                dateTimeUTC: '2020-03-27T18:32:57.9928041',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 12 },
                problem: null,
                leaveTypes: [
                  {
                    leaveTypeID: 'ed08dffe-788e-4b24-9630-f0fa2f4d164c',
                    name: 'Holiday',
                    isPaidLeave: true,
                    showOnPayslip: true,
                    updatedDateUTC: '2020-02-13T15:56:11Z',
                    isStatutoryLeave: false,
                    isActive: true,
                  },
                  {
                    leaveTypeID: '1d2778ee-86ea-45c0-bbf8-1045485f6b3f',
                    name: 'Parental Leave',
                    isPaidLeave: true,
                    showOnPayslip: true,
                    updatedDateUTC: '2020-03-27T18:19:53Z',
                    isStatutoryLeave: false,
                    isActive: true,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          ActiveOnly: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LeaveTypes',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollUk'],
      operationId: 'createLeaveType',
      summary: 'Creates a new leave type',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LeaveTypeObjectSchema)),
              example: {
                id: '89aeb982-d6e8-45dd-a853-fcaee4fc99cc',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-21T02:59:35.5461123',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leaveType: {
                  leaveTypeID: '4c027a23-6e7b-4547-808b-c34b2b140fef',
                  name: 'My opebvwbfxf Leave',
                  isPaidLeave: false,
                  showOnPayslip: true,
                  updatedDateUTC: '2020-04-21T02:59:35.3831249Z',
                  isStatutoryLeave: null,
                  isActive: true,
                },
              },
            },
          },
        },
        '400': {
          description: 'validation error for a bad request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)) },
          },
        },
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
    validator('json', Schema.toStandardSchemaV1(LeaveTypeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LeaveTypes/:LeaveTypeID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getLeaveType',
      summary: 'Retrieves a specific leave type by using a unique leave type ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LeaveTypeObjectSchema)),
              example: {
                id: '684454f6-d808-46e0-b83d-5593a560b9d0',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-21T02:59:34.9401664',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leaveType: {
                  leaveTypeID: 'ed08dffe-788e-4b24-9630-f0fa2f4d164c',
                  name: 'Holiday',
                  isPaidLeave: true,
                  showOnPayslip: true,
                  updatedDateUTC: '2020-04-20T20:14:31',
                  isStatutoryLeave: false,
                  isActive: true,
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ LeaveTypeID: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
