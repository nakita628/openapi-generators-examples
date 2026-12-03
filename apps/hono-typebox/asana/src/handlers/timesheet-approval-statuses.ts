import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateTimesheetApprovalStatusRequestSchema,
  UpdateTimesheetApprovalStatusRequestSchema,
} from '../components'

export const timesheetApprovalStatusesHandler = new Hono()
  .get(
    '/timesheet_approval_statuses/:timesheet_approval_status_gid',
    tbValidator('param', Type.Object({ timesheet_approval_status_gid: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/timesheet_approval_statuses/:timesheet_approval_status_gid',
    tbValidator('param', Type.Object({ timesheet_approval_status_gid: Type.String() })),
    tbValidator(
      'query',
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
    tbValidator(
      'json',
      Type.Object({ data: Type.Optional(UpdateTimesheetApprovalStatusRequestSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/timesheet_approval_statuses',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/timesheet_approval_statuses',
    tbValidator(
      'query',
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
    tbValidator(
      'json',
      Type.Object({ data: Type.Optional(CreateTimesheetApprovalStatusRequestSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
