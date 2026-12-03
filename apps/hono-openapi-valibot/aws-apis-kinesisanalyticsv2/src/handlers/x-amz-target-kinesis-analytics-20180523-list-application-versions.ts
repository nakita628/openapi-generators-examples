import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InvalidArgumentExceptionSchema,
  UnsupportedOperationExceptionSchema,
  ListApplicationVersionsResponseSchema,
  ListApplicationVersionsRequestSchema,
} from '../components'

export const xAmzTargetKinesisAnalytics20180523ListApplicationVersionsHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions',
  describeRoute({
    operationId: 'ListApplicationVersions',
    description:
      '<p>Lists all the versions for the specified application, including versions that were rolled back. The response also includes a summary of the configuration associated with each version.</p> <p>To get the complete description of a specific application version, invoke the <a>DescribeApplicationVersion</a> operation.</p> <note> <p>This operation is supported only for Amazon Kinesis Data Analytics for Apache Flink.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListApplicationVersionsResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('KinesisAnalytics_20180523.ListApplicationVersions'),
    }),
  ),
  validator('json', ListApplicationVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
