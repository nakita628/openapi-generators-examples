import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  DescribeComponentConfigurationResponseSchema,
  DescribeComponentConfigurationRequestSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceDescribeComponentConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration',
    describeRoute({
      operationId: 'DescribeComponentConfiguration',
      description: 'Describes the monitoring configuration of the component.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeComponentConfigurationResponseSchema) },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
        'x-amz-target': "'EC2WindowsBarleyService.DescribeComponentConfiguration'",
      }),
    ),
    validator('json', DescribeComponentConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
