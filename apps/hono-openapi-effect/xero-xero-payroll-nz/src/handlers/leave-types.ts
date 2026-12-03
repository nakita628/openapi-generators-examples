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
      tags: ['PayrollNz'],
      operationId: 'getLeaveTypes',
      summary: 'Retrieves leave types',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LeaveTypesSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T20:49:58.4095603',
                httpStatusCode: 'OK',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 15 },
                problem: null,
                leaveTypes: [
                  {
                    leaveTypeID: 'b0b1b79e-2a25-46c2-ad08-ca25ef48d7e4',
                    name: 'Annual Leave',
                    isPaidLeave: true,
                    showOnPayslip: true,
                    updatedDateUTC: '2019-09-22T23:09:32Z',
                    isActive: true,
                    typeOfUnits: 'Hours',
                    typeOfUnitsToAccrue: 'Days',
                  },
                  {
                    leaveTypeID: '71b548db-6e40-4b64-be8b-f6a71455d8ab',
                    name: 'Annual Leave - Cash Up',
                    isPaidLeave: true,
                    showOnPayslip: true,
                    updatedDateUTC: '2019-09-22T23:09:32Z',
                    isActive: true,
                    typeOfUnits: 'Hours',
                    typeOfUnitsToAccrue: 'Days',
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
      tags: ['PayrollNz'],
      operationId: 'createLeaveType',
      summary: 'Creates a new leave type',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LeaveTypeObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T20:49:59.9135451',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leaveType: {
                  leaveTypeID: '80464f55-b5c9-4d05-84c7-219d98baa3e2',
                  name: 'My wqwhhiktun Leave',
                  isPaidLeave: false,
                  showOnPayslip: true,
                  updatedDateUTC: '2020-08-27T20:49:59.8315619',
                  isActive: true,
                  typeOfUnits: 'Hours',
                  typeOfUnitsToAccrue: 'Hours',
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
      tags: ['PayrollNz'],
      operationId: 'getLeaveType',
      summary: 'Retrieves a specific leave type by using a unique leave type ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LeaveTypeObjectSchema)),
              example: {
                id: '00000000-0000-0000-0000-000000000000',
                providerName: 'provider-name',
                dateTimeUTC: '2020-08-27T20:49:58.7293665',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                leaveType: {
                  leaveTypeID: 'b0b1b79e-2a25-46c2-ad08-ca25ef48d7e4',
                  name: 'Annual Leave',
                  isPaidLeave: true,
                  showOnPayslip: true,
                  updatedDateUTC: '2019-09-22T23:09:32',
                  isActive: true,
                  typeOfUnits: 'Hours',
                  typeOfUnitsToAccrue: 'Days',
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
