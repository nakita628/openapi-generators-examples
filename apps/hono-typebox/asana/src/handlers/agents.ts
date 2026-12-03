import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const agentsHandler = new Hono().get(
  '/agents/:agent_gid',
  tbValidator('param', Type.Object({ agent_gid: Type.String() })),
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
            Type.Literal('behavior_guidance'),
            Type.Literal('description'),
            Type.Literal('name'),
            Type.Literal('photo'),
            Type.Literal('photo.image_1024x1024'),
            Type.Literal('photo.image_128x128'),
            Type.Literal('photo.image_21x21'),
            Type.Literal('photo.image_27x27'),
            Type.Literal('photo.image_36x36'),
            Type.Literal('photo.image_60x60'),
            Type.Literal('resource_subtype'),
            Type.Literal('workspace'),
          ]),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
