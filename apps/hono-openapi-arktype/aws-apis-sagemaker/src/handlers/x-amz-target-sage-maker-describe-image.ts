import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeImageResponseSchema,
  DescribeImageRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeImageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeImage',
  describeRoute({
    operationId: 'DescribeImage',
    description: 'Describes a SageMaker image.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeImageResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeImage'",
    }),
  ),
  validator('json', DescribeImageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
