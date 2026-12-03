import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TypesDurationSchema } from '../components'

export const encryptionHandler = new Hono().post(
  '/_encryption/_reset',
  tbValidator(
    'query',
    Type.Object({
      accept_data_loss: Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
      master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
