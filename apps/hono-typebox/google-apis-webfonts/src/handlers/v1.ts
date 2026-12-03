import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v1Handler = new Hono().get(
  '/v1/webfonts',
  tbValidator(
    'query',
    Type.Object({
      '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
      access_token: Type.Optional(Type.String()),
      alt: Type.Optional(
        Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
      ),
      callback: Type.Optional(Type.String()),
      fields: Type.Optional(Type.String()),
      key: Type.Optional(Type.String()),
      oauth_token: Type.Optional(Type.String()),
      prettyPrint: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      quotaUser: Type.Optional(Type.String()),
      upload_protocol: Type.Optional(Type.String()),
      uploadType: Type.Optional(Type.String()),
      capability: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('CAPABILITY_UNSPECIFIED'),
            Type.Literal('WOFF2'),
            Type.Literal('VF'),
          ]),
        ),
      ),
      family: Type.Optional(Type.Array(Type.String())),
      sort: Type.Optional(
        Type.Union([
          Type.Literal('SORT_UNDEFINED'),
          Type.Literal('ALPHA'),
          Type.Literal('DATE'),
          Type.Literal('POPULARITY'),
          Type.Literal('STYLE'),
          Type.Literal('TRENDING'),
        ]),
      ),
      subset: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
