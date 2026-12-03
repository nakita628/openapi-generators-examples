import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { SiteVerificationWebResourceGettokenRequestSchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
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
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(SiteVerificationWebResourceGettokenRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
