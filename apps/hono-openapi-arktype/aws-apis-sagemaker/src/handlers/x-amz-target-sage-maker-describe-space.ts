import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeSpaceResponseSchema,
  DescribeSpaceRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeSpaceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeSpace',
  describeRoute({
    operationId: 'DescribeSpace',
    description: 'Describes the space.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeSpaceResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribeSpace'",
    }),
  ),
  validator('json', DescribeSpaceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
