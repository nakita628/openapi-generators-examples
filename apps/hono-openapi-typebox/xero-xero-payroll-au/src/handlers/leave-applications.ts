import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { LeaveApplicationsSchema, LeaveApplicationSchema, APIExceptionSchema } from '../components'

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

export const leaveApplicationsHandler = new Hono()
  .get(
    '/LeaveApplications',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollAu'],
      operationId: 'getLeaveApplications',
      summary: 'Retrieves leave applications',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LeaveApplicationsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573679791199)/',
                LeaveApplications: [
                  {
                    LeaveApplicationID: '1d4cd583-0107-4386-936b-672eb3d1f624',
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1573171200000+0000)/',
                        PayPeriodEndDate: '/Date(1573689600000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 0,
                      },
                    ],
                    Title: 'vacation',
                    StartDate: '/Date(1573516800000+0000)/',
                    EndDate: '/Date(1573516800000+0000)/',
                    UpdatedDateUTC: '/Date(1573623008000+0000)/',
                    PayOutType: 'DEFAULT',
                  },
                  {
                    LeaveApplicationID: '3b934902-1e16-4c02-a3d3-68fa7d63e01d',
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1573171200000+0000)/',
                        PayPeriodEndDate: '/Date(1573689600000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 8,
                      },
                    ],
                    Title: 'Cashed Out',
                    StartDate: '/Date(1573516800000+0000)/',
                    EndDate: '/Date(1573516800000+0000)/',
                    UpdatedDateUTC: '/Date(1573623008000+0000)/',
                    PayOutType: 'CASHED_OUT',
                  },
                  {
                    LeaveApplicationID: '62b90465-66e9-4c3a-8151-de1e6335554d',
                    EmployeeID: 'b34e89ff-770d-4099-b7e5-f968767118bc',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1571961600000+0000)/',
                        PayPeriodEndDate: '/Date(1572480000000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 0,
                      },
                      {
                        PayPeriodStartDate: '/Date(1572566400000+0000)/',
                        PayPeriodEndDate: '/Date(1573084800000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 0,
                      },
                    ],
                    Title: 'Yep Carer Leave',
                    Description: 'My updated Description',
                    StartDate: '/Date(1572559200000+0000)/',
                    EndDate: '/Date(1572645600000+0000)/',
                    UpdatedDateUTC: '/Date(1573447344000+0000)/',
                    PayOutType: 'DEFAULT',
                  },
                  {
                    LeaveApplicationID: 'e8bd9eeb-18c9-4475-9c81-b298f9aa26c0',
                    EmployeeID: 'b34e89ff-770d-4099-b7e5-f968767118bc',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1571961600000+0000)/',
                        PayPeriodEndDate: '/Date(1572480000000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 0,
                      },
                      {
                        PayPeriodStartDate: '/Date(1572566400000+0000)/',
                        PayPeriodEndDate: '/Date(1573084800000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 0,
                      },
                    ],
                    Title: 'Hello World',
                    StartDate: '/Date(1572559200000+0000)/',
                    EndDate: '/Date(1572645600000+0000)/',
                    UpdatedDateUTC: '/Date(1573447343000+0000)/',
                    PayOutType: 'DEFAULT',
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
    '/LeaveApplications',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollAu'],
      summary: 'Creates a leave application',
      operationId: 'createLeaveApplication',
      responses: {
        '200': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LeaveApplicationsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573679791917)/',
                LeaveApplications: [
                  {
                    LeaveApplicationID: '5f7097e4-51f2-46cc-921b-45bc73ea7831',
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1572566400000+0000)/',
                        PayPeriodEndDate: '/Date(1573084800000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 7.6,
                      },
                    ],
                    Title: 'Hello World',
                    StartDate: '/Date(1572559200000+0000)/',
                    EndDate: '/Date(1572645600000+0000)/',
                    UpdatedDateUTC: '/Date(1573679791897+0000)/',
                    PayOutType: 'DEFAULT',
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
    validator('json', toStandardSchemaV1(Type.Array(LeaveApplicationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LeaveApplications/v2',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollAu'],
      operationId: 'getLeaveApplicationsV2',
      summary: 'Retrieves leave applications including leave requests',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LeaveApplicationsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573679791199)/',
                LeaveApplications: [
                  {
                    LeaveApplicationID: '1d4cd583-0107-4386-936b-672eb3d1f624',
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1573171200000+0000)/',
                        PayPeriodEndDate: '/Date(1573689600000+0000)/',
                        LeavePeriodStatus: 'REQUESTED',
                        NumberOfUnits: 4,
                      },
                    ],
                    Title: 'vacation',
                    StartDate: '/Date(1573516800000+0000)/',
                    EndDate: '/Date(1573516800000+0000)/',
                    UpdatedDateUTC: '/Date(1573623008000+0000)/',
                    PayOutType: 'DEFAULT',
                  },
                  {
                    LeaveApplicationID: '3b934902-1e16-4c02-a3d3-68fa7d63e01d',
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1573171200000+0000)/',
                        PayPeriodEndDate: '/Date(1573689600000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 8,
                      },
                    ],
                    Title: 'Cashed Out',
                    StartDate: '/Date(1573516800000+0000)/',
                    EndDate: '/Date(1573516800000+0000)/',
                    UpdatedDateUTC: '/Date(1573623008000+0000)/',
                    PayOutType: 'CASHED_OUT',
                  },
                  {
                    LeaveApplicationID: '62b90465-66e9-4c3a-8151-de1e6335554d',
                    EmployeeID: 'b34e89ff-770d-4099-b7e5-f968767118bc',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1571961600000+0000)/',
                        PayPeriodEndDate: '/Date(1572480000000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 8,
                      },
                      {
                        PayPeriodStartDate: '/Date(1572566400000+0000)/',
                        PayPeriodEndDate: '/Date(1573084800000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 8,
                      },
                    ],
                    Title: 'Yep Carer Leave',
                    Description: 'My updated Description',
                    StartDate: '/Date(1572559200000+0000)/',
                    EndDate: '/Date(1572645600000+0000)/',
                    UpdatedDateUTC: '/Date(1573447344000+0000)/',
                    PayOutType: 'DEFAULT',
                  },
                  {
                    LeaveApplicationID: 'e8bd9eeb-18c9-4475-9c81-b298f9aa26c0',
                    EmployeeID: 'b34e89ff-770d-4099-b7e5-f968767118bc',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1571961600000+0000)/',
                        PayPeriodEndDate: '/Date(1572480000000+0000)/',
                        LeavePeriodStatus: 'PROCESSED',
                        NumberOfUnits: 8,
                      },
                      {
                        PayPeriodStartDate: '/Date(1572566400000+0000)/',
                        PayPeriodEndDate: '/Date(1573084800000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 8,
                      },
                    ],
                    Title: 'Hello World',
                    StartDate: '/Date(1572559200000+0000)/',
                    EndDate: '/Date(1572645600000+0000)/',
                    UpdatedDateUTC: '/Date(1573447343000+0000)/',
                    PayOutType: 'DEFAULT',
                  },
                  {
                    LeaveApplicationID: '3f93110a-df13-49c7-b82f-a069813df188',
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1573171200000+0000)/',
                        PayPeriodEndDate: '/Date(1573689600000+0000)/',
                        LeavePeriodStatus: 'REJECTED',
                        NumberOfUnits: 8,
                      },
                    ],
                    Title: 'vacation',
                    StartDate: '/Date(1573516800000+0000)/',
                    EndDate: '/Date(1573516800000+0000)/',
                    UpdatedDateUTC: '/Date(1573623008000+0000)/',
                    PayOutType: 'DEFAULT',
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
  .get(
    '/LeaveApplications/:LeaveApplicationID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees', 'payroll.employees.read'] }],
      tags: ['PayrollAu'],
      summary: 'Retrieves a leave application by a unique leave application id',
      operationId: 'getLeaveApplication',
      responses: {
        '200': {
          description: 'search results matching criteria',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LeaveApplicationsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573679791457)/',
                LeaveApplications: [
                  {
                    LeaveApplicationID: '1d4cd583-0107-4386-936b-672eb3d1f624',
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1573171200000+0000)/',
                        PayPeriodEndDate: '/Date(1573689600000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 7.6,
                      },
                    ],
                    Title: 'vacation',
                    StartDate: '/Date(1573516800000+0000)/',
                    EndDate: '/Date(1573516800000+0000)/',
                    UpdatedDateUTC: '/Date(1573623008000+0000)/',
                    PayOutType: 'DEFAULT',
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
          LeaveApplicationID: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LeaveApplications/:LeaveApplicationID',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollAu'],
      summary: 'Updates a specific leave application',
      operationId: 'updateLeaveApplication',
      responses: {
        '200': {
          description: 'A successful request',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LeaveApplicationsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: '3f93110a-df13-49c7-b82f-a069813df188',
                DateTimeUTC: '/Date(1573679792293)/',
                LeaveApplications: [
                  {
                    LeaveApplicationID: '1d4cd583-0107-4386-936b-672eb3d1f624',
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1572566400000+0000)/',
                        PayPeriodEndDate: '/Date(1573084800000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 7.6,
                      },
                    ],
                    Title: 'vacation',
                    Description: 'My updated Description',
                    StartDate: '/Date(1572559200000+0000)/',
                    EndDate: '/Date(1572645600000+0000)/',
                    UpdatedDateUTC: '/Date(1573679792293+0000)/',
                    PayOutType: 'DEFAULT',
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
      'param',
      toStandardSchemaV1(
        Type.Object({
          LeaveApplicationID: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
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
    validator('json', toStandardSchemaV1(Type.Array(LeaveApplicationSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LeaveApplications/:LeaveApplicationID/approve',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollAu'],
      summary: 'Approve a requested leave application by a unique leave application id',
      operationId: 'approveLeaveApplication',
      responses: {
        '200': {
          description: 'Application successfully approved',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LeaveApplicationsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573679791457)/',
                LeaveApplications: [
                  {
                    LeaveApplicationID: '1d4cd583-0107-4386-936b-672eb3d1f624',
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1573171200000+0000)/',
                        PayPeriodEndDate: '/Date(1573689600000+0000)/',
                        LeavePeriodStatus: 'SCHEDULED',
                        NumberOfUnits: 7.6,
                      },
                    ],
                    Title: 'Requested Leave',
                    StartDate: '/Date(1573516800000+0000)/',
                    EndDate: '/Date(1573516800000+0000)/',
                    UpdatedDateUTC: '/Date(1573623008000+0000)/',
                    PayOutType: 'DEFAULT',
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
          LeaveApplicationID: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LeaveApplications/:LeaveApplicationID/reject',
    describeRoute({
      security: [{ OAuth2: ['payroll.employees'] }],
      tags: ['PayrollAu'],
      summary: 'Reject a leave application by a unique leave application id',
      operationId: 'rejectLeaveApplication',
      responses: {
        '200': {
          description: 'Application successfully rejected',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LeaveApplicationsSchema)),
              example: {
                Id: '00000000-0000-0000-0000-000000000000',
                Status: 'OK',
                ProviderName: 'provider-name',
                DateTimeUTC: '/Date(1573679791457)/',
                LeaveApplications: [
                  {
                    LeaveApplicationID: '1d4cd583-0107-4386-936b-672eb3d1f624',
                    EmployeeID: 'cdfb8371-0b21-4b8a-8903-1024df6c391e',
                    LeaveTypeID: '184ea8f7-d143-46dd-bef3-0c60e1aa6fca',
                    LeavePeriods: [
                      {
                        PayPeriodStartDate: '/Date(1573171200000+0000)/',
                        PayPeriodEndDate: '/Date(1573689600000+0000)/',
                        LeavePeriodStatus: 'REJECTED',
                        NumberOfUnits: 7.6,
                      },
                    ],
                    Title: 'Requested Leave',
                    StartDate: '/Date(1573516800000+0000)/',
                    EndDate: '/Date(1573516800000+0000)/',
                    UpdatedDateUTC: '/Date(1573623008000+0000)/',
                    PayOutType: 'DEFAULT',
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
          LeaveApplicationID: Type.String({
            format: 'uuid',
            examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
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
    (c) => { throw new Error('Not implemented') },
  )
