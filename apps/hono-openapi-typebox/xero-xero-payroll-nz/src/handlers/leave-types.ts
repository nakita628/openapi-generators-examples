import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProblemSchema,
  LeaveTypesSchema,
  LeaveTypeObjectSchema,
  LeaveTypeSchema,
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
              schema: resolver(toStandardSchemaV1(LeaveTypesSchema)),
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
          ActiveOnly: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(LeaveTypeObjectSchema)),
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
    validator('json', toStandardSchemaV1(LeaveTypeSchema)),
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
              schema: resolver(toStandardSchemaV1(LeaveTypeObjectSchema)),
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
      toStandardSchemaV1(Type.Object({ LeaveTypeID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
