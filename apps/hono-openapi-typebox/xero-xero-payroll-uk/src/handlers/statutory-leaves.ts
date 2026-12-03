import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProblemSchema,
  EmployeeStatutoryLeavesSummariesSchema,
  EmployeeStatutorySickLeaveObjectSchema,
  EmployeeStatutorySickLeaveSchema,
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

export const statutoryLeavesHandler = new Hono()
  .get(
    '/StatutoryLeaves/Summary/:EmployeeID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getStatutoryLeaveSummary',
      summary:
        "Retrieves a specific employee's summary of statutory leaves using a unique employee ID",
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EmployeeStatutoryLeavesSummariesSchema)),
              example: {
                id: '1908f4d1-b85d-4d6d-a885-6b6e2922ad03',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-02T19:47:06.0791382',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                statutoryLeaves: [
                  {
                    statutoryLeaveID: '17f4c3c7-d65c-4572-9118-03798f26f813',
                    employeeID: 'aad6b292-7b94-408b-93f6-e489867e3fb0',
                    type: 'Sick',
                    endDate: '2020-04-01',
                    startDate: '2020-03-28',
                    isEntitled: false,
                    status: 'Pending',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          EmployeeID: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          activeOnly: Type.Optional(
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
    '/StatutoryLeaves/Sick',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings'] }],
      tags: ['PayrollUk'],
      operationId: 'createEmployeeStatutorySickLeave',
      summary: 'Creates statutory sick leave records',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EmployeeStatutorySickLeaveObjectSchema)),
              example: {
                id: '35c840a3-04aa-43f1-9171-f7eaf4fd4454',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-20T18:59:28.3440854',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                statutorySickLeave: {
                  statutoryLeaveID: 'a2b5a1fb-ae21-47b4-876d-0b61fa6b37ab',
                  employeeID: 'aad6b292-7b94-408b-93f6-e489867e3fb0',
                  leaveTypeID: 'aab78802-e9d3-4bbd-bc87-df858054988f',
                  startDate: '2020-04-21',
                  endDate: '2020-04-24',
                  workPattern: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  isPregnancyRelated: false,
                  sufficientNotice: true,
                  isEntitled: false,
                  entitlementWeeksRequested: 0.8,
                  entitlementWeeksQualified: 27.2,
                  entitlementWeeksRemaining: 26.4,
                  overlapsWithOtherLeave: false,
                  entitlementFailureReasons: ['NotQualifiedInPreviousPiw'],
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
    validator('json', toStandardSchemaV1(EmployeeStatutorySickLeaveSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StatutoryLeaves/Sick/:StatutorySickLeaveID',
    describeRoute({
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
      tags: ['PayrollUk'],
      operationId: 'getEmployeeStatutorySickLeave',
      summary: 'Retrieves a statutory sick leave for an employee',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EmployeeStatutorySickLeaveObjectSchema)),
              example: {
                id: 'c484213d-6225-4ede-bc5e-e81ef350af41',
                providerName: 'provider-name',
                dateTimeUTC: '2020-04-17T18:31:49.3895522',
                httpStatusCode: 'OK',
                pagination: null,
                problem: null,
                statutorySickLeave: {
                  statutoryLeaveID: '17f4c3c7-d65c-4572-9118-03798f26f813',
                  employeeID: 'aad6b292-7b94-408b-93f6-e489867e3fb0',
                  leaveTypeID: '054a2b5e-fe51-4494-9486-3e3130323c69',
                  startDate: '2020-03-28',
                  endDate: '2020-04-01',
                  workPattern: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  isPregnancyRelated: false,
                  sufficientNotice: true,
                  isEntitled: false,
                  entitlementWeeksRequested: 0.6,
                  entitlementWeeksQualified: 28,
                  entitlementWeeksRemaining: 0,
                  overlapsWithOtherLeave: false,
                  entitlementFailureReasons: ['AweLowerThanLel'],
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          StatutorySickLeaveID: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
