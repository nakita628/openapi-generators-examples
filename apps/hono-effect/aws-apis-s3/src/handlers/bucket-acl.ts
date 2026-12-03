import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const bucketAclHandler = new Hono()
  .get(
    '/:Bucket#acl',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ Bucket: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acl: Schema.String.check(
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
            .pipe(Schema.decodeTo(Schema.Literal(true))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-expected-bucket-owner': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket#acl',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ Bucket: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acl: Schema.String.check(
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
            .pipe(Schema.decodeTo(Schema.Literal(true))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-acl': Schema.optionalKey(
            Schema.Literals(['private', 'public-read', 'public-read-write', 'authenticated-read']),
          ),
          'content-md5': Schema.optionalKey(Schema.String),
          'x-amz-sdk-checksum-algorithm': Schema.optionalKey(
            Schema.Literals(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
          ),
          'x-amz-grant-full-control': Schema.optionalKey(Schema.String),
          'x-amz-grant-read': Schema.optionalKey(Schema.String),
          'x-amz-grant-read-acp': Schema.optionalKey(Schema.String),
          'x-amz-grant-write': Schema.optionalKey(Schema.String),
          'x-amz-grant-write-acp': Schema.optionalKey(Schema.String),
          'x-amz-expected-bucket-owner': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
