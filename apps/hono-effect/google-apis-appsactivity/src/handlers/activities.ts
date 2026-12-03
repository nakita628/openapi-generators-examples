import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const activitiesHandler = new Hono().get(
  '/activities',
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
        'drive.ancestorId': Schema.optionalKey(Schema.String),
        'drive.fileId': Schema.optionalKey(Schema.String),
        groupingStrategy: Schema.optionalKey(Schema.Literals(['driveUi', 'none'])),
        pageSize: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        pageToken: Schema.optionalKey(Schema.String),
        source: Schema.optionalKey(Schema.String),
        userId: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
