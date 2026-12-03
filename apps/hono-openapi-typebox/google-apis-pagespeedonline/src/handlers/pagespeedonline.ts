import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PagespeedApiPagespeedResponseV5Schema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const pagespeedonlineHandler = new Hono().get(
  '/pagespeedonline/v5/runPagespeed',
  describeRoute({
    description:
      'Runs PageSpeed analysis on the page at the specified URL, and returns PageSpeed scores, a list of suggestions to make that page faster, and other information.',
    operationId: 'pagespeedonline.pagespeedapi.runpagespeed',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(PagespeedApiPagespeedResponseV5Schema)),
          },
        },
        description: 'Successful response',
      },
    },
    security: [{ Oauth2: ['openid'], Oauth2c: ['openid'] }],
    tags: ['pagespeedapi'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
