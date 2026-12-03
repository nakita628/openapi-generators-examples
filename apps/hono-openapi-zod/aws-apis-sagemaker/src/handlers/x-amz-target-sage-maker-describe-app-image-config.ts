import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  DescribeAppImageConfigResponseSchema,
  DescribeAppImageConfigRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeAppImageConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAppImageConfig',
  describeRoute({
    operationId: 'DescribeAppImageConfig',
    description: 'Describes an AppImageConfig.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAppImageConfigResponseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DescribeAppImageConfig'),
    }),
  ),
  validator('json', DescribeAppImageConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
