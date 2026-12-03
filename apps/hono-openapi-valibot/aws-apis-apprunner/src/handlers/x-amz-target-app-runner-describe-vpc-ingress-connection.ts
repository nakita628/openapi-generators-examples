import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AppRunner.DescribeVpcIngressConnection'),
    }),
  ),
  validator('json', DescribeVpcIngressConnectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
