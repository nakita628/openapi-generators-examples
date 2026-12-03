import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const pagespeedonlineHandler = new Hono().get(
  '/pagespeedonline/v5/runPagespeed',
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
      url: Type.String(),
      captchaToken: Type.Optional(Type.String()),
      category: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('CATEGORY_UNSPECIFIED'),
            Type.Literal('ACCESSIBILITY'),
            Type.Literal('BEST_PRACTICES'),
            Type.Literal('PERFORMANCE'),
            Type.Literal('PWA'),
            Type.Literal('SEO'),
          ]),
        ),
      ),
      locale: Type.Optional(Type.String()),
      strategy: Type.Optional(
        Type.Union([
          Type.Literal('STRATEGY_UNSPECIFIED'),
          Type.Literal('DESKTOP'),
          Type.Literal('MOBILE'),
        ]),
      ),
      utm_campaign: Type.Optional(Type.String()),
      utm_source: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
