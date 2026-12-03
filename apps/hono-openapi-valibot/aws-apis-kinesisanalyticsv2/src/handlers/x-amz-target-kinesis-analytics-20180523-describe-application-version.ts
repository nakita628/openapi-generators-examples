import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InvalidArgumentExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DescribeApplicationVersionResponseSchema,
  DescribeApplicationVersionRequestSchema,
} from '../components'

export const xAmzTargetKinesisAnalytics20180523DescribeApplicationVersionHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationVersion',
  describeRoute({
    operationId: 'DescribeApplicationVersion',
    description:
      '<p>Provides a detailed description of a specified version of the application. To see a list of all the versions of an application, invoke the <a>ListApplicationVersions</a> operation.</p> <note> <p>This operation is supported only for Amazon Kinesis Data Analytics for Apache Flink.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeApplicationVersionResponseSchema) },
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
      'x-amz-target': v.literal('KinesisAnalytics_20180523.DescribeApplicationVersion'),
    }),
  ),
  validator('json', DescribeApplicationVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
