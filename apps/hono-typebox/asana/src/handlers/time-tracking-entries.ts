import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UpdateTimeTrackingEntryRequestSchema } from '../components'

export const timeTrackingEntriesHandler = new Hono()
  .get(
    '/time_tracking_entries/:time_tracking_entry_gid',
    tbValidator('param', Type.Object({ time_tracking_entry_gid: Type.String() })),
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
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('attributable_to'),
              Type.Literal('attributable_to.name'),
              Type.Literal('attributable_to.resource_subtype'),
              Type.Literal('billable_status'),
              Type.Literal('categories'),
              Type.Literal('categories.color'),
              Type.Literal('categories.name'),
              Type.Literal('created_at'),
              Type.Literal('created_by'),
              Type.Literal('created_by.name'),
              Type.Literal('description'),
              Type.Literal('duration_minutes'),
              Type.Literal('entered_on'),
              Type.Literal('task'),
              Type.Literal('task.created_by'),
              Type.Literal('task.name'),
              Type.Literal('task.resource_subtype'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/time_tracking_entries/:time_tracking_entry_gid',
    tbValidator('param', Type.Object({ time_tracking_entry_gid: Type.String() })),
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
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('attributable_to'),
              Type.Literal('attributable_to.name'),
              Type.Literal('attributable_to.resource_subtype'),
              Type.Literal('billable_status'),
              Type.Literal('categories'),
              Type.Literal('categories.color'),
              Type.Literal('categories.name'),
              Type.Literal('created_at'),
              Type.Literal('created_by'),
              Type.Literal('created_by.name'),
              Type.Literal('description'),
              Type.Literal('duration_minutes'),
              Type.Literal('entered_on'),
              Type.Literal('task'),
              Type.Literal('task.created_by'),
              Type.Literal('task.name'),
              Type.Literal('task.resource_subtype'),
            ]),
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ data: Type.Optional(UpdateTimeTrackingEntryRequestSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/time_tracking_entries/:time_tracking_entry_gid',
    tbValidator('param', Type.Object({ time_tracking_entry_gid: Type.String() })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_tracking_entries',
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
        task: Type.Optional(Type.String()),
        attributable_to: Type.Optional(Type.String()),
        portfolio: Type.Optional(Type.String()),
        user: Type.Optional(Type.String()),
        assignee: Type.Optional(Type.String()),
        workspace: Type.Optional(Type.String()),
        entered_on_start_date: Type.Optional(Type.String({ format: 'date' })),
        entered_on_end_date: Type.Optional(Type.String({ format: 'date' })),
        timesheet_approval_status: Type.Optional(Type.String()),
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
              Type.Literal('assignee'),
              Type.Literal('assignee.name'),
              Type.Literal('attributable_to'),
              Type.Literal('attributable_to.name'),
              Type.Literal('attributable_to.resource_subtype'),
              Type.Literal('categories'),
              Type.Literal('categories.color'),
              Type.Literal('categories.name'),
              Type.Literal('created_by'),
              Type.Literal('created_by.name'),
              Type.Literal('duration_minutes'),
              Type.Literal('entered_on'),
              Type.Literal('offset'),
              Type.Literal('path'),
              Type.Literal('uri'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
