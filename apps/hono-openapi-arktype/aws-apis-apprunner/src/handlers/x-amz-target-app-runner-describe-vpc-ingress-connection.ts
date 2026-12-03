import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeVpcIngressConnectionResponseSchema,
  DescribeVpcIngressConnectionRequestSchema,
} from '../components'

export const xAmzTargetAppRunnerDescribeVpcIngressConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DescribeVpcIngressConnection',
  describeRoute({
    operationId: 'DescribeVpcIngressConnection',
    description: 'Return a full description of an App Runner VPC Ingress Connection resource.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeVpcIngressConnectionResponseSchema) },
        },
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
      'x-amz-target': "'AppRunner.DescribeVpcIngressConnection'",
    }),
  ),
  validator('json', DescribeVpcIngressConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
