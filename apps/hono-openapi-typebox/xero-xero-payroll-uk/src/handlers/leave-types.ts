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
      tags: ['PayrollUk'],
      operationId: 'getLeaveTypes',
      summary: 'Retrieves leave types',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LeaveTypesSchema)),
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
      tags: ['PayrollUk'],
      operationId: 'createLeaveType',
      summary: 'Creates a new leave type',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LeaveTypeObjectSchema)),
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
      tags: ['PayrollUk'],
      operationId: 'getLeaveType',
      summary: 'Retrieves a specific leave type by using a unique leave type ID',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LeaveTypeObjectSchema)),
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
      toStandardSchemaV1(Type.Object({ LeaveTypeID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
