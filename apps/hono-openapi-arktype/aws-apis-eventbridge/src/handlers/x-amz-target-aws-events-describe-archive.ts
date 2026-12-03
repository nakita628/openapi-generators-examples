import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InternalExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  DescribeArchiveResponseSchema,
  DescribeArchiveRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsDescribeArchiveHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribeArchive',
  describeRoute({
    operationId: 'DescribeArchive',
    description: 'Retrieves details about an archive.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeArchiveResponseSchema) } },
      },
      '480': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': "'AWSEvents.DescribeArchive'",
    }),
  ),
  validator('json', DescribeArchiveRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
