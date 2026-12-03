import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const ocsHandler = new Hono().put(
  '/ocs/v2.php/apps/viewer/api/v1/config/:key',
  tbValidator('param', Type.Object({ key: Type.String() })),
  tbValidator(
    'header',
    Type.Object({
      'ocs-apirequest': Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            default: 'true',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      value: Type.Union([Type.Integer(), Type.Boolean()], {
        description:
          'Its new value: a number for a setting with a range, true or false for a toggle',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
