import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const workspaceMembershipsHandler = new Hono().get(
  '/workspace_memberships/:workspace_membership_gid',
  tbValidator('param', Type.Object({ workspace_membership_gid: Type.String() })),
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
            Type.Literal('created_at'),
            Type.Literal('is_active'),
            Type.Literal('is_admin'),
            Type.Literal('is_guest'),
            Type.Literal('is_view_only'),
            Type.Literal('user'),
            Type.Literal('user.name'),
            Type.Literal('user_task_list'),
            Type.Literal('user_task_list.name'),
            Type.Literal('user_task_list.owner'),
            Type.Literal('user_task_list.workspace'),
            Type.Literal('vacation_dates'),
            Type.Literal('vacation_dates.end_on'),
            Type.Literal('vacation_dates.start_on'),
            Type.Literal('workspace'),
            Type.Literal('workspace.name'),
          ]),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
