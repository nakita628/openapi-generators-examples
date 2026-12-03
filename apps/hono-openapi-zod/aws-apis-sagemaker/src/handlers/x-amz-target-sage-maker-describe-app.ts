import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  DescribeAppResponseSchema,
  DescribeAppRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeAppHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeApp',
  describeRoute({
    operationId: 'DescribeApp',
    description: 'Describes the app.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAppResponseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DescribeApp'),
    }),
  ),
  validator('json', DescribeAppRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
