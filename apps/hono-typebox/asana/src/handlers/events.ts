import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const eventsHandler = new Hono().get(
  '/events',
  tbValidator(
    'query',
    Type.Object({
      resource: Type.String(),
      sync: Type.Optional(Type.String()),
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
            Type.Literal('action'),
            Type.Literal('change'),
            Type.Literal('change.action'),
            Type.Literal('change.added_value'),
            Type.Literal('change.field'),
            Type.Literal('change.new_value'),
            Type.Literal('change.removed_value'),
            Type.Literal('created_at'),
            Type.Literal('parent'),
            Type.Literal('parent.name'),
            Type.Literal('resource'),
            Type.Literal('resource.name'),
            Type.Literal('type'),
            Type.Literal('user'),
            Type.Literal('user.name'),
          ]),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
