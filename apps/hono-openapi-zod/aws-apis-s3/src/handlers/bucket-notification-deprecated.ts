import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NotificationConfigurationDeprecatedSchema } from '../components'

export const bucketNotificationDeprecatedHandler = new Hono()
  .get(
    '/:Bucket#notification&deprecated!',
    describeRoute({
      deprecated: true,
      operationId: 'GetBucketNotification',
      description:
        ' No longer used, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetBucketNotificationConfiguration.html">GetBucketNotificationConfiguration</a>.',
      externalDocs: {
        url: 'http://docs.amazonwebservices.com/AmazonS3/latest/API/RESTBucketGETnotification.html',
      },
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(NotificationConfigurationDeprecatedSchema) } },
        },
      },
    }),
    validator('param', z.object({ Bucket: z.string() })),
    validator('query', z.object({ notification: z.stringbool().pipe(z.literal(true)) })),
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
    '/:Bucket#notification&deprecated!',
    describeRoute({
      deprecated: true,
      operationId: 'PutBucketNotification',
      description:
        ' No longer used, see the <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketNotificationConfiguration.html">PutBucketNotificationConfiguration</a> operation.',
      externalDocs: {
        url: 'http://docs.amazonwebservices.com/AmazonS3/latest/API/RESTBucketPUTnotification.html',
      },
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ Bucket: z.string() })),
    validator('query', z.object({ notification: z.stringbool().pipe(z.literal(true)) })),
    validator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'content-md5': z.string().exactOptional(),
        'x-amz-sdk-checksum-algorithm': z
          .enum(['CRC32', 'CRC32C', 'SHA1', 'SHA256'])
          .exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
