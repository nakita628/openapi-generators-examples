import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InvalidArgumentExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DescribeApplicationSnapshotResponseSchema,
  DescribeApplicationSnapshotRequestSchema,
} from '../components'

export const xAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshotHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.DescribeApplicationSnapshot',
  describeRoute({
    operationId: 'DescribeApplicationSnapshot',
    description: 'Returns information about a snapshot of application state data.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeApplicationSnapshotResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '482': {
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'KinesisAnalytics_20180523.DescribeApplicationSnapshot'",
    }),
  ),
  validator('json', DescribeApplicationSnapshotRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
