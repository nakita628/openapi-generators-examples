import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeFilterResponseSchema,
  DescribeFilterRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeDescribeFilterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeFilter',
  describeRoute({
    operationId: 'DescribeFilter',
    description: "Describes a filter's properties.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeFilterResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'AmazonPersonalize.DescribeFilter'",
    }),
  ),
  validator('json', DescribeFilterRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
