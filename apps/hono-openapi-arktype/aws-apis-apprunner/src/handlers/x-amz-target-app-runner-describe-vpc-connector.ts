import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeVpcConnectorResponseSchema,
  DescribeVpcConnectorRequestSchema,
} from '../components'

export const xAmzTargetAppRunnerDescribeVpcConnectorHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DescribeVpcConnector',
  describeRoute({
    operationId: 'DescribeVpcConnector',
    description: 'Return a description of an App Runner VPC connector resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeVpcConnectorResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': "'AppRunner.DescribeVpcConnector'",
    }),
  ),
  validator('json', DescribeVpcConnectorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
