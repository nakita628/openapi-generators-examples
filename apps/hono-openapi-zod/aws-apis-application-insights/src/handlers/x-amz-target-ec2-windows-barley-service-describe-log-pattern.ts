import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('EC2WindowsBarleyService.DescribeLogPattern'),
    }),
  ),
  validator('json', DescribeLogPatternRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
