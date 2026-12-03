import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { BatchRequestSchema } from '../components'

export const batchHandler = new Hono().post(
  '/batch',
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
          Type.Union([Type.Literal('body'), Type.Literal('headers'), Type.Literal('status_code')]),
        ),
      ),
    }),
  ),
  tbValidator('json', Type.Object({ data: Type.Optional(BatchRequestSchema) })),
  (c) => { throw new Error('Not implemented') },
)
