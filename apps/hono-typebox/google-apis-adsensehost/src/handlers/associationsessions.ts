import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const associationsessionsHandler = new Hono()
  .get(
    '/associationsessions/start',
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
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
        userIp: Type.Optional(Type.String()),
        productCode: Type.Array(
          Type.Union([
            Type.Literal('AFC'),
            Type.Literal('AFG'),
            Type.Literal('AFMC'),
            Type.Literal('AFS'),
            Type.Literal('AFV'),
          ]),
        ),
        websiteUrl: Type.String(),
        callbackUrl: Type.Optional(Type.String()),
        userLocale: Type.Optional(Type.String()),
        websiteLocale: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/associationsessions/verify',
    tbValidator(
      'query',
      Type.Object({
        alt: Type.Optional(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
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
        userIp: Type.Optional(Type.String()),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
