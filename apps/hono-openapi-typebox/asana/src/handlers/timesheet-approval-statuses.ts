import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NextPageSchema,
  CreateTimesheetApprovalStatusRequestSchema,
  UpdateTimesheetApprovalStatusRequestSchema,
  TimesheetApprovalStatusCompactSchema,
  TimesheetApprovalStatusResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  PaymentRequiredResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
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

export const timesheetApprovalStatusesHandler = new Hono()
  .get(
    '/timesheet_approval_statuses/:timesheet_approval_status_gid',
    describeRoute({
      summary: 'Get a timesheet approval status',
      description:
        '<b>Required scope: </b><code>timesheet_approval_statuses:read</code>\n\nReturns the complete timesheet approval status record for a single timesheet approval status.',
      tags: ['Timesheet approval statuses'],
      operationId: 'getTimesheetApprovalStatus',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested timesheet approval status.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(TimesheetApprovalStatusResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['timesheet_approval_statuses:read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ timesheet_approval_status_gid: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('approval_status'),
                Type.Literal('created_at'),
                Type.Literal('end_date'),
                Type.Literal('start_date'),
                Type.Literal('user'),
                Type.Literal('user.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/timesheet_approval_statuses/:timesheet_approval_status_gid',
    describeRoute({
      summary: 'Update a timesheet approval status',
      description:
        '<b>Required scope: </b><code>timesheet_approval_statuses:write</code>\n\nUpdates the approval status of a timesheet approval status. The update supports state transitions such as submitting, recalling submission, approving, and rejecting. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged. Invalid transitions will result in a 400 error.',
      tags: ['Timesheet approval statuses'],
      operationId: 'updateTimesheetApprovalStatus',
      responses: {
        '200': {
          description: 'Successfully updated the requested timesheet approval status.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(TimesheetApprovalStatusResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['timesheet_approval_statuses:write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ timesheet_approval_status_gid: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('approval_status'),
                Type.Literal('created_at'),
                Type.Literal('end_date'),
                Type.Literal('start_date'),
                Type.Literal('user'),
                Type.Literal('user.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ data: Type.Optional(UpdateTimesheetApprovalStatusRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timesheet_approval_statuses',
    describeRoute({
      summary: 'Get multiple timesheet approval statuses',
      description:
        '<b>Required scope: </b><code>timesheet_approval_statuses:read</code>\n\nReturns a list of timesheet approval statuses filtered by workspace and optionally by user, date range, or approval status.',
      tags: ['Timesheet approval statuses'],
      operationId: 'getTimesheetApprovalStatuses',
      responses: {
        '200': {
          description: 'Successfully retrieved the requested timesheet approval statuses.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(TimesheetApprovalStatusCompactSchema)),
                    next_page: Type.Optional(NextPageSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['timesheet_approval_statuses:read'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          workspace: Type.String(),
          user: Type.Optional(Type.String()),
          from_date: Type.Optional(Type.String({ format: 'date' })),
          to_date: Type.Optional(Type.String({ format: 'date' })),
          approval_statuses: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String()),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('approval_status'),
                Type.Literal('created_at'),
                Type.Literal('end_date'),
                Type.Literal('offset'),
                Type.Literal('path'),
                Type.Literal('start_date'),
                Type.Literal('uri'),
                Type.Literal('user'),
                Type.Literal('user.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/timesheet_approval_statuses',
    describeRoute({
      summary: 'Create a timesheet approval status',
      description:
        "<b>Required scope: </b><code>timesheet_approval_statuses:write</code>\n\nCreates a new timesheet approval status for a user's timesheet week. The start_date must be a Monday or Sunday, and end_date must be the last day of that week (Sunday for a Monday start, Saturday for a Sunday start).\nReturns the created timesheet approval status record.",
      tags: ['Timesheet approval statuses'],
      operationId: 'createTimesheetApprovalStatus',
      responses: {
        '201': {
          description: 'Successfully created a timesheet approval status.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ data: Type.Optional(TimesheetApprovalStatusResponseSchema) }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '402': PaymentRequiredResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      security: [{ personalAccessToken: [] }, { oauth2: ['timesheet_approval_statuses:write'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          opt_pretty: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          opt_fields: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('approval_status'),
                Type.Literal('created_at'),
                Type.Literal('end_date'),
                Type.Literal('start_date'),
                Type.Literal('user'),
                Type.Literal('user.name'),
                Type.Literal('workspace'),
                Type.Literal('workspace.name'),
              ]),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ data: Type.Optional(CreateTimesheetApprovalStatusRequestSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
