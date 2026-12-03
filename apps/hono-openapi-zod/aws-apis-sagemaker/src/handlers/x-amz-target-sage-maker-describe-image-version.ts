import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  DescribeImageVersionResponseSchema,
  DescribeImageVersionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeImageVersionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeImageVersion',
  describeRoute({
    operationId: 'DescribeImageVersion',
    description: 'Describes a version of a SageMaker image.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeImageVersionResponseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DescribeImageVersion'),
    }),
  ),
  validator('json', DescribeImageVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
