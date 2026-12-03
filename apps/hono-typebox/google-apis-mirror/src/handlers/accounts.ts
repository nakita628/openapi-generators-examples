import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AccountSchema } from '../components'

export const accountsHandler = new Hono().post(
  '/accounts/:userToken/:accountType/:accountName',
  tbValidator(
    'param',
    Type.Object({
      userToken: Type.String(),
      accountType: Type.String(),
      accountName: Type.String(),
    }),
  ),
  tbValidator(
    'query',
    Type.Object({
      alt: Type.Optional(Type.Literal('json', { default: 'json' })),
      fields: Type.Optional(Type.String()),
      key: Type.Optional(Type.String()),
      oauth_token: Type.Optional(Type.String()),
      prettyPrint: Type.Optional(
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
      quotaUser: Type.Optional(Type.String()),
      userIp: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('json', AccountSchema),
  (c) => { throw new Error('Not implemented') },
)
