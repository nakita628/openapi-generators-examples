import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AccountSchema } from '../components'

export const accountsHandler = new Hono().post(
  '/accounts/:userToken/:accountType/:accountName',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        userToken: Schema.String,
        accountType: Schema.String,
        accountName: Schema.String,
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(AccountSchema)),
  (c) => { throw new Error('Not implemented') },
)
