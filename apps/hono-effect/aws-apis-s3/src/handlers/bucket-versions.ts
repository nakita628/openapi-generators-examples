import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { OptionalObjectAttributesSchema } from '../components'

export const bucketVersionsHandler = new Hono().get(
  '/:Bucket#versions',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ Bucket: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        delimiter: Schema.optionalKey(Schema.String),
        'encoding-type': Schema.optionalKey(
          Schema.Literal('url').annotate({
            description:
              'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
          }),
        ),
        'key-marker': Schema.optionalKey(Schema.String),
        'max-keys': Schema.optionalKey(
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
        prefix: Schema.optionalKey(Schema.String),
        'version-id-marker': Schema.optionalKey(Schema.String),
        MaxKeys: Schema.optionalKey(Schema.String),
        KeyMarker: Schema.optionalKey(Schema.String),
        VersionIdMarker: Schema.optionalKey(Schema.String),
        versions: Schema.String.check(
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
        'x-amz-request-payer': Schema.optionalKey(
          Schema.Literal('requester').annotate({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          }),
        ),
        'x-amz-optional-object-attributes': Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(OptionalObjectAttributesSchema)),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
