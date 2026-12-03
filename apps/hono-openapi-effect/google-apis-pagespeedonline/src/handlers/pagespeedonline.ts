import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { PagespeedApiPagespeedResponseV5Schema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(PagespeedApiPagespeedResponseV5Schema)),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        url: Schema.String,
        captchaToken: Schema.optionalKey(Schema.String),
        category: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'CATEGORY_UNSPECIFIED',
                  'ACCESSIBILITY',
                  'BEST_PRACTICES',
                  'PERFORMANCE',
                  'PWA',
                  'SEO',
                ]),
              ),
            ),
          ),
        ),
        locale: Schema.optionalKey(Schema.String),
        strategy: Schema.optionalKey(
          Schema.Literals(['STRATEGY_UNSPECIFIED', 'DESKTOP', 'MOBILE']),
        ),
        utm_campaign: Schema.optionalKey(Schema.String),
        utm_source: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
