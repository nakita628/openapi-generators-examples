import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const bucketDeleteHandler = new Hono().post(
  '/:Bucket#delete',
  sValidator('param', v.object({ Bucket: v.string() })),
  sValidator(
    'query',
    v.object({
      delete: v.pipe(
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
        'x-amz-mfa': v.string(),
        'x-amz-request-payer': v.pipe(
          v.literal('requester'),
          v.description(
            'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          ),
        ),
        'x-amz-bypass-governance-retention': v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'x-amz-expected-bucket-owner': v.string(),
        'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
