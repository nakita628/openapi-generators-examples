import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AppRunner.DescribeVpcIngressConnection'),
    }),
  ),
  validator('json', DescribeVpcIngressConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
