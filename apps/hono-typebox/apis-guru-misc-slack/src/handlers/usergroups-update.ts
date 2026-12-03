import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const usergroupsUpdateHandler = new Hono().post(
  '/usergroups.update',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channels: Type.Optional(
        Type.String({
          description:
            'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
        }),
      ),
      description: Type.Optional(
        Type.String({ description: 'A short description of the User Group.' }),
      ),
      handle: Type.Optional(
        Type.String({
          description: 'A mention handle. Must be unique among channels, users and User Groups.',
        }),
      ),
      include_count: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      name: Type.Optional(
        Type.String({
          description: 'A name for the User Group. Must be unique among User Groups.',
        }),
      ),
      usergroup: Type.String({ description: 'The encoded ID of the User Group to update.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
