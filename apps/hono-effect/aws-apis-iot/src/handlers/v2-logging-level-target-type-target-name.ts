import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v2LoggingLevelTargetTypeTargetNameHandler = new Hono().delete(
  '/v2LoggingLevel#targetType&targetName',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        targetType: Schema.Literals([
          'DEFAULT',
          'THING_GROUP',
          'CLIENT_ID',
          'SOURCE_IP',
          'PRINCIPAL_ID',
        ]),
        targetName: Schema.String,
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
