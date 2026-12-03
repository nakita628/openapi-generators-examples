import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const projectMembershipsHandler = new Hono().get(
  '/project_memberships/:project_membership_gid',
  tbValidator('param', Type.Object({ project_membership_gid: Type.String() })),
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
            Type.Literal('access_level'),
            Type.Literal('member'),
            Type.Literal('member.name'),
            Type.Literal('parent'),
            Type.Literal('parent.name'),
            Type.Literal('parent.resource_subtype'),
            Type.Literal('project'),
            Type.Literal('project.name'),
            Type.Literal('project.resource_subtype'),
            Type.Literal('user'),
            Type.Literal('user.name'),
            Type.Literal('write_access'),
          ]),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
