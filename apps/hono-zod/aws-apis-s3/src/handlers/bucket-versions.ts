import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OptionalObjectAttributesSchema } from '../components'

export const bucketVersionsHandler = new Hono().get(
  '/:Bucket#versions',
  sValidator('param', z.object({ Bucket: z.string() })),
  sValidator(
    'query',
    z.object({
      delimiter: z.string().exactOptional(),
      'encoding-type': z
        .literal('url')
        .meta({
          description:
            'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
        })
        .exactOptional(),
      'key-marker': z.string().exactOptional(),
      'max-keys': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      prefix: z.string().exactOptional(),
      'version-id-marker': z.string().exactOptional(),
      MaxKeys: z.string().exactOptional(),
      KeyMarker: z.string().exactOptional(),
      VersionIdMarker: z.string().exactOptional(),
      versions: z.stringbool().pipe(z.literal(true)),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-expected-bucket-owner': z.string().exactOptional(),
      'x-amz-request-payer': z
        .literal('requester')
        .meta({
          description:
            'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
        })
        .exactOptional(),
      'x-amz-optional-object-attributes': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(OptionalObjectAttributesSchema),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
