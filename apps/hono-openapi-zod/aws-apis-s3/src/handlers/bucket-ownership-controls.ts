import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GetBucketOwnershipControlsOutputSchema } from '../components'

export const bucketOwnershipControlsHandler = new Hono()
  .get(
    '/:Bucket#ownershipControls',
    describeRoute({
      operationId: 'GetBucketOwnershipControls',
      description:
        '<p>Retrieves <code>OwnershipControls</code> for an Amazon S3 bucket. To use this operation, you must have the <code>s3:GetBucketOwnershipControls</code> permission. For more information about Amazon S3 permissions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-with-s3-actions.html">Specifying permissions in a policy</a>. </p> <p>For information about Amazon S3 Object Ownership, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html">Using Object Ownership</a>. </p> <p>The following operations are related to <code>GetBucketOwnershipControls</code>:</p> <ul> <li> <p> <a>PutBucketOwnershipControls</a> </p> </li> <li> <p> <a>DeleteBucketOwnershipControls</a> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetBucketOwnershipControlsOutputSchema) } },
        },
      },
    }),
    validator('param', z.object({ Bucket: z.string() })),
    validator('query', z.object({ ownershipControls: z.stringbool().pipe(z.literal(true)) })),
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
    '/:Bucket#ownershipControls',
    describeRoute({
      operationId: 'PutBucketOwnershipControls',
      description:
        '<p>Creates or modifies <code>OwnershipControls</code> for an Amazon S3 bucket. To use this operation, you must have the <code>s3:PutBucketOwnershipControls</code> permission. For more information about Amazon S3 permissions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/user-guide/using-with-s3-actions.html">Specifying permissions in a policy</a>. </p> <p>For information about Amazon S3 Object Ownership, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/user-guide/about-object-ownership.html">Using object ownership</a>. </p> <p>The following operations are related to <code>PutBucketOwnershipControls</code>:</p> <ul> <li> <p> <a>GetBucketOwnershipControls</a> </p> </li> <li> <p> <a>DeleteBucketOwnershipControls</a> </p> </li> </ul>',
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ Bucket: z.string() })),
    validator('query', z.object({ ownershipControls: z.stringbool().pipe(z.literal(true)) })),
    validator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'content-md5': z.string().exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket#ownershipControls',
    describeRoute({
      operationId: 'DeleteBucketOwnershipControls',
      description:
        '<p>Removes <code>OwnershipControls</code> for an Amazon S3 bucket. To use this operation, you must have the <code>s3:PutBucketOwnershipControls</code> permission. For more information about Amazon S3 permissions, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/using-with-s3-actions.html">Specifying Permissions in a Policy</a>.</p> <p>For information about Amazon S3 Object Ownership, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/about-object-ownership.html">Using Object Ownership</a>. </p> <p>The following operations are related to <code>DeleteBucketOwnershipControls</code>:</p> <ul> <li> <p> <a>GetBucketOwnershipControls</a> </p> </li> <li> <p> <a>PutBucketOwnershipControls</a> </p> </li> </ul>',
      responses: { '204': { description: 'Success' } },
    }),
    validator('param', z.object({ Bucket: z.string() })),
    validator('query', z.object({ ownershipControls: z.stringbool().pipe(z.literal(true)) })),
    validator(
      'header',
      z.object({
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-expected-bucket-owner': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
