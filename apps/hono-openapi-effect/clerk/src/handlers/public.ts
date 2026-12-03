import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const publicHandler = new Hono().get(
  '/public/interstitial',
  describeRoute({
    operationId: 'GetPublicInterstitial',
    security: [],
    summary: 'Returns the markup for the interstitial page',
    description:
      "The Clerk interstitial endpoint serves an html page that loads clerk.js in order to check the user's authentication state.\nIt is used by Clerk SDKs when the user's authentication state cannot be immediately determined.",
    tags: ['Miscellaneous'],
    responses: {
      '200': { description: 'The interstitial page markup' },
      '400': { description: 'A required query parameter is missing' },
      '500': { description: 'An infinite redirect loop was detected' },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        frontendApi: Schema.optionalKey(Schema.String),
        frontend_api: Schema.optionalKey(Schema.String),
        publishable_key: Schema.optionalKey(Schema.String),
        proxy_url: Schema.optionalKey(Schema.String),
        domain: Schema.optionalKey(Schema.String),
        sign_in_url: Schema.optionalKey(Schema.String),
        use_domain_for_script: Schema.optionalKey(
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
