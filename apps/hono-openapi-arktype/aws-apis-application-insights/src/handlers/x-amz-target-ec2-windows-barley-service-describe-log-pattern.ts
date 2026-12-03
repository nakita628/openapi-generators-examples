import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  DescribeLogPatternResponseSchema,
  DescribeLogPatternRequestSchema,
} from '../components'

export const xAmzTargetEc2WindowsBarleyServiceDescribeLogPatternHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern',
  describeRoute({
    operationId: 'DescribeLogPattern',
    description: 'Describe a specific log pattern from a <code>LogPatternSet</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeLogPatternResponseSchema) } },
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
      'x-amz-target': "'EC2WindowsBarleyService.DescribeLogPattern'",
    }),
  ),
  validator('json', DescribeLogPatternRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
