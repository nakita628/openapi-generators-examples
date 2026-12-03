import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bucketAccelerateHandler = new Hono()
  .get(
    '/:Bucket#accelerate',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator('query', z.object({ accelerate: z.stringbool().pipe(z.literal(true)) })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket#accelerate',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator('query', z.object({ accelerate: z.stringbool().pipe(z.literal(true)) })),
    sValidator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
        'x-amz-sdk-checksum-algorithm': z
          .enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
