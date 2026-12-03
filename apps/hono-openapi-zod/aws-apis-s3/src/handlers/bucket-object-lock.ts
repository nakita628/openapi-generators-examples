import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GetObjectLockConfigurationOutputSchema,
  PutObjectLockConfigurationOutputSchema,
} from '../components'

export const bucketObjectLockHandler = new Hono()
  .get(
    '/:Bucket#object-lock',
    describeRoute({
      operationId: 'GetObjectLockConfiguration',
      description:
        '<p>Gets the Object Lock configuration for a bucket. The rule specified in the Object Lock configuration will be applied by default to every new object placed in the specified bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lock.html">Locking Objects</a>.</p> <p>The following action is related to <code>GetObjectLockConfiguration</code>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObjectAttributes.html">GetObjectAttributes</a> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetObjectLockConfigurationOutputSchema) } },
        },
      },
    }),
    validator('param', z.object({ Bucket: z.string() })),
    validator('query', z.object({ 'object-lock': z.stringbool().pipe(z.literal(true)) })),
    validator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket#object-lock',
    describeRoute({
      operationId: 'PutObjectLockConfiguration',
      description:
        '<p>Places an Object Lock configuration on the specified bucket. The rule specified in the Object Lock configuration will be applied by default to every new object placed in the specified bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lock.html">Locking Objects</a>. </p> <note> <ul> <li> <p>The <code>DefaultRetention</code> settings require both a mode and a period.</p> </li> <li> <p>The <code>DefaultRetention</code> period can be either <code>Days</code> or <code>Years</code> but you must select one. You cannot specify <code>Days</code> and <code>Years</code> at the same time.</p> </li> <li> <p>You can only enable Object Lock for new buckets. If you want to turn on Object Lock for an existing bucket, contact Amazon Web Services Support.</p> </li> </ul> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(PutObjectLockConfigurationOutputSchema) } },
        },
      },
    }),
    validator('param', z.object({ Bucket: z.string() })),
    validator('query', z.object({ 'object-lock': z.stringbool().pipe(z.literal(true)) })),
    validator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-request-payer': z
          .literal('requester')
          .meta({
            description:
              'Confirms that the requester knows that they will be charged for the request. Bucket owners need not specify this parameter in their requests. For information about downloading objects from Requester Pays buckets, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/ObjectsinRequesterPaysBuckets.html">Downloading Objects in Requester Pays Buckets</a> in the <i>Amazon S3 User Guide</i>.',
          })
          .exactOptional(),
        'x-amz-bucket-object-lock-token': z.string().exactOptional(),
        'content-md5': z.string().exactOptional(),
        'x-amz-sdk-checksum-algorithm': z
          .enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
