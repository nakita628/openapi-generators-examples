import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const publicHandler = new Hono().get(
  '/public/interstitial',
  sValidator(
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
