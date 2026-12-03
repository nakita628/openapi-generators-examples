import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OptionalObjectAttributesSchema } from '../components'

export const bucketListType2Handler = new Hono().get(
  '/:Bucket#list-type=2',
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
      'max-keys': v.optional(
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
      'continuation-token': v.optional(v.string()),
      'fetch-owner': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'start-after': v.optional(v.string()),
      MaxKeys: v.optional(v.string()),
      ContinuationToken: v.optional(v.string()),
      'list-type': v.literal('2'),
    }),
  ),
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-security-token': v.string(),
        'x-amz-request-payer': v.pipe(
          v.literal('requester'),
          v.description(
            'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
        'x-amz-expected-bucket-owner': v.string(),
        'x-amz-optional-object-attributes': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(OptionalObjectAttributesSchema),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
