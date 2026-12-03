import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  DescribeModelCardResponseSchema,
  DescribeModelCardRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeModelCardHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModelCard',
  describeRoute({
    operationId: 'DescribeModelCard',
    description:
      'Describes the content, creation time, and security configuration of an Amazon SageMaker Model Card.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeModelCardResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DescribeModelCard'),
    }),
  ),
  validator('json', DescribeModelCardRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
