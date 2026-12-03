import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { OptionalObjectAttributesSchema } from '../components'

export const bucketVersionsHandler = new Hono().get(
  '/:Bucket#versions',
  tbValidator('param', Type.Object({ Bucket: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      delimiter: Type.Optional(Type.String()),
      'encoding-type': Type.Optional(
        Type.Literal('url', {
          description:
            'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
        }),
      ),
      'key-marker': Type.Optional(Type.String()),
      'max-keys': Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      prefix: Type.Optional(Type.String()),
      'version-id-marker': Type.Optional(Type.String()),
      MaxKeys: Type.Optional(Type.String()),
      KeyMarker: Type.Optional(Type.String()),
      VersionIdMarker: Type.Optional(Type.String()),
      versions: Type.Literal(true),
    }),
  ),
  tbValidator(
    'header',
    Type.Object({
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-expected-bucket-owner': Type.Optional(Type.String()),
      'x-amz-request-payer': Type.Optional(
        Type.Literal('requester', {
          description:
            'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        }),
      ),
      'x-amz-optional-object-attributes': Type.Optional(Type.Array(OptionalObjectAttributesSchema)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
