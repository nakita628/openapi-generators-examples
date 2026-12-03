import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const bucketUploadsHandler = new Hono().get(
  '/:Bucket#uploads',
  sValidator('param', v.object({ Bucket: v.string() })),
  sValidator(
    'query',
    v.object({
      delimiter: v.optional(v.string()),
      'encoding-type': v.optional(
        v.pipe(
          v.literal('url'),
          v.description(
            'Requests Amazon S3 to encode the object keys in the response and specifies the encoding method to use. An object key can contain any Unicode character; however, the XML 1.0 parser cannot parse some characters, such as characters with an ASCII value from 0 to 10. For characters that are not supported in XML 1.0, you can add this parameter to request that Amazon S3 encode the keys in the response.',
          ),
        ),
      ),
      'key-marker': v.optional(v.string()),
      'max-uploads': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      prefix: v.optional(v.string()),
      'upload-id-marker': v.optional(v.string()),
      MaxUploads: v.optional(v.string()),
      KeyMarker: v.optional(v.string()),
      UploadIdMarker: v.optional(v.string()),
      uploads: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.literal(true),
      ),
    }),
  ),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-security-token': v.string(),
        'x-amz-expected-bucket-owner': v.string(),
        'x-amz-request-payer': v.pipe(
          v.literal('requester'),
          v.description(
            'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
