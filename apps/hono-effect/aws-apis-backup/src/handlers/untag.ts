import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StringSchema } from '../components'

export const untagHandler = new Hono().post(
  '/untag/:resourceArn',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ resourceArn: Schema.String }))),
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
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        TagKeyList: Schema.Array(StringSchema).annotate({
          description: 'A list of keys to identify which key-value tags to remove from a resource.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
