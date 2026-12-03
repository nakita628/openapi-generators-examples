import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const publicHandler = new Hono().get(
  '/public/interstitial',
  tbValidator(
    'query',
    Type.Object({
      frontendApi: Type.Optional(Type.String()),
      frontend_api: Type.Optional(Type.String()),
      publishable_key: Type.Optional(Type.String()),
      proxy_url: Type.Optional(Type.String()),
      domain: Type.Optional(Type.String()),
      sign_in_url: Type.Optional(Type.String()),
      use_domain_for_script: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
