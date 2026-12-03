import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ Bucket: v.string() })),
    validator(
      'query',
      v.object({
        notification: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ 'x-amz-security-token': v.string(), 'x-amz-expected-bucket-owner': v.string() }),
      ),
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
    validator('param', v.object({ Bucket: v.string() })),
    validator(
      'query',
      v.object({
        notification: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          v.literal(true),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-security-token': v.string(),
          'content-md5': v.string(),
          'x-amz-sdk-checksum-algorithm': v.picklist(['CRC32', 'CRC32C', 'SHA1', 'SHA256']),
          'x-amz-expected-bucket-owner': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
